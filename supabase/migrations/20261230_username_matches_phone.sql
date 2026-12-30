-- Existing accounts keep their phone value and use it as their login name too.
update public.users
set username = phone
where username is distinct from phone;
