import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { PGlite } from '@electric-sql/pglite';

const employee = '184b9c4b-61e6-4006-8553-2eb3aaa35841';
const coworker = '0334fce4-6b34-415f-b56c-96275bd33126';
const hr = 'a98b40bd-7679-4614-b6fa-d6fe4d017988';
const dates = "'Personal', '2026-12-08', '2026-12-09', 'Demo time off'";
const insertLeave = `insert into public.leave_requests (leave_type, start_date, end_date, reason) values (${dates}) returning id`;

test('StaffDesk migration enforces the employee and HR workflows', async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  // Emulate the Auth-owned schema and role claims in local PostgreSQL.
  await db.exec(`create role authenticated; create role anon; create schema auth;
    create table auth.users(id uuid primary key, raw_user_meta_data jsonb, email text);
    create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth to authenticated;`);
  await db.exec(await readFile(new URL('../supabase/migrations/202612070001_staffdesk.sql', import.meta.url), 'utf8'));
  await db.exec(await readFile(new URL('../supabase/migrations/202612110001_prevent_hr_self_assignment.sql', import.meta.url), 'utf8'));
  await db.query(`insert into auth.users(id, raw_user_meta_data, email) values ($1, '{"display_name":"Alex Cruz","role":"hr"}', 'alex@example.test'),
    ($2, '{"display_name":"Morgan Reyes"}', 'morgan@example.test'), ($3, '{"display_name":"Jamie Tan"}', 'jamie@example.test')`, [employee, coworker, hr]);
  await db.exec(await readFile(new URL('../supabase/migrations/202612110002_profile_email.sql', import.meta.url), 'utf8'));
  assert.equal((await db.query('select email from public.profiles where id = $1', [employee])).rows[0].email, 'alex@example.test');
  await db.query("update auth.users set email = 'alex.new@example.test' where id = $1", [employee]);
  assert.equal((await db.query('select email from public.profiles where id = $1', [employee])).rows[0].email, 'alex.new@example.test');
  const newUser = '23b9c4b0-61e6-4006-8553-2eb3aaa35841';
  await db.query("insert into auth.users(id, raw_user_meta_data, email) values ($1, '{}', 'new@example.test')", [newUser]);
  assert.equal((await db.query('select email from public.profiles where id = $1', [newUser])).rows[0].email, 'new@example.test');
  await db.query('delete from auth.users where id = $1', [newUser]);
  await db.query("update public.profiles set role = 'hr' where id = $1", [hr]);

  async function actAs(userId) {
    await db.exec('set role authenticated');
    await db.query("select set_config('request.jwt.claim.sub', $1, false)", [userId]);
  }

  await db.exec('set role anon');
  await assert.rejects(db.query('select * from public.profiles'), { code: '42501' });
  await assert.rejects(db.query('select * from public.leave_requests'), { code: '42501' });
  await assert.rejects(db.query("select public.rename_my_profile('Anonymous')"), { code: '42501' });
  await actAs(employee);
  const mine = await db.query('select id, role from public.profiles');
  assert.deepEqual(mine.rows, [{ id: employee, role: 'employee' }]);
  assert.equal((await db.query('select id from public.departments')).rows.length, 3);
  await db.query("select public.rename_my_profile('Avery Cruz')");
  assert.equal((await db.query('select display_name from public.profiles')).rows[0].display_name, 'Avery Cruz');
  await assert.rejects(db.query("update public.profiles set role = 'hr'"), { code: '42501' });
  await assert.rejects(db.query("update public.profiles set email = 'other@example.test'"), { code: '42501' });
  assert.equal((await db.query("update public.profiles set job_title = 'Coordinator' where id = $1", [employee])).affectedRows, 0);
  await assert.rejects(db.query("insert into public.departments(name) values ('Unauthorized')"), { code: '42501' });
  await assert.rejects(db.query(`insert into public.leave_requests (leave_type, start_date, end_date, reason, status)
    values (${dates}, 'approved')`), { code: '42501' });
  const insertWithFields = 'insert into public.leave_requests (leave_type, start_date, end_date, reason) values ($1, $2, $3, $4)';
  for (const fields of [
    ['Unknown', '2026-12-08', '2026-12-09', 'Demo time off'],
    ['Personal', '2026-12-09', '2026-12-08', 'Demo time off'],
    ['Personal', '2026-12-08', '2026-12-09', ' ab '],
    ['Personal', '2026-12-08', '2026-12-09', 'a'.repeat(1001)],
  ]) {
    await assert.rejects(db.query(insertWithFields, fields), { code: '23514' });
  }
  const first = (await db.query(insertLeave)).rows[0].id;
  const disposable = (await db.query(insertLeave)).rows[0].id;
  assert.equal((await db.query('select id from public.leave_requests')).rows.length, 2);
  assert.equal((await db.query("update public.leave_requests set reason = 'Updated demo reason' where id = $1", [first])).affectedRows, 1);
  assert.equal((await db.query('delete from public.leave_requests where id = $1', [disposable])).affectedRows, 1);
  const second = (await db.query(insertLeave)).rows[0].id;

  await actAs(coworker);
  assert.deepEqual((await db.query('select id from public.leave_requests')).rows, []);
  assert.equal((await db.query("update public.leave_requests set reason = 'Wrong user' where id = $1", [first])).affectedRows, 0);
  assert.equal((await db.query('delete from public.leave_requests where id = $1', [first])).affectedRows, 0);
  await assert.rejects(db.query("select public.review_leave($1, 'approved')", [first]), { code: '42501' });

  await actAs(hr);
  assert.equal((await db.query('select id from public.profiles')).rows.length, 3);
  assert.equal((await db.query('select id from public.leave_requests')).rows.length, 2);
  const personal = (await db.query(insertLeave)).rows[0].id;
  await assert.rejects(db.query("select public.review_leave($1, 'approved')", [personal]), { code: 'P0001' });
  const decisionQuery = 'select status, reviewed_by, reviewed_at, reason from public.leave_requests where id = $1';
  assert.deepEqual((await db.query(decisionQuery, [personal])).rows, [
    { status: 'pending', reviewed_by: null, reviewed_at: null, reason: 'Demo time off' },
  ]);
  await db.query("select public.review_leave($1, 'approved')", [first]);
  const approved = (await db.query(decisionQuery, [first])).rows[0];
  assert.equal(approved.status, 'approved');
  assert.equal(approved.reviewed_by, hr);
  assert.ok(approved.reviewed_at instanceof Date && Number.isFinite(approved.reviewed_at.valueOf()));
  assert.equal(approved.reason, 'Updated demo reason');
  await assert.rejects(db.query("select public.review_leave($1, 'declined')", [first]), { code: 'P0001' });
  await db.query("select public.review_leave($1, 'declined')", [second]);
  const declined = (await db.query(decisionQuery, [second])).rows[0];
  assert.equal(declined.status, 'declined');
  assert.equal(declined.reviewed_by, hr);
  assert.ok(declined.reviewed_at instanceof Date && Number.isFinite(declined.reviewed_at.valueOf()));

  const department = (await db.query("insert into public.departments(name) values ('Finance') returning id")).rows[0].id;
  assert.equal((await db.query("update public.profiles set job_title = 'Director', department_id = $1 where id = $2", [department, hr])).affectedRows, 0);
  await db.query("update public.departments set name = 'Finance and Accounting' where id = $1", [department]);
  await assert.rejects(db.query('update public.profiles set department_id = $1 where id = $2', [hr, employee]), { code: '23503' });
  await db.query("update public.profiles set department_id = $1, job_title = 'Coordinator' where id = $2", [department, employee]);
  await assert.rejects(db.query('delete from public.departments where id = $1', [department]), { code: '23503' });
  await db.query('update public.profiles set department_id = null where id = $1', [employee]);
  assert.equal((await db.query('delete from public.departments where id = $1', [department])).affectedRows, 1);

  await actAs(employee);
  assert.equal((await db.query('delete from public.leave_requests where id = $1', [first])).affectedRows, 0);
  assert.equal((await db.query("update public.leave_requests set reason = 'Too late' where id = $1", [first])).affectedRows, 0);
  assert.deepEqual((await db.query(decisionQuery, [first])).rows, [approved]);
  assert.deepEqual((await db.query(decisionQuery, [second])).rows, [declined]);
});
