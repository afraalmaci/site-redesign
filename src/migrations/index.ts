import * as migration_20261208_112950 from './20261208_112950';
import * as migration_20261208_164730_blob_references from './20261208_164730_blob_references';
import * as migration_20261209_183508_drafts_live_preview from './20261209_183508_drafts_live_preview';
import * as migration_20261209_190000_recruiter_role from './20261209_190000_recruiter_role';
import * as migration_20261209_200000_user_roles from './20261209_200000_user_roles';

export const migrations = [
  {
    up: migration_20261208_112950.up,
    down: migration_20261208_112950.down,
    name: '20261208_112950',
  },
  {
    up: migration_20261208_164730_blob_references.up,
    down: migration_20261208_164730_blob_references.down,
    name: '20261208_164730_blob_references',
  },
  {
    up: migration_20261209_183508_drafts_live_preview.up,
    down: migration_20261209_183508_drafts_live_preview.down,
    name: '20261209_183508_drafts_live_preview',
  },
  {
    up: migration_20261209_190000_recruiter_role.up,
    down: migration_20261209_190000_recruiter_role.down,
    name: '20261209_190000_recruiter_role',
  },
  {
    up: migration_20261209_200000_user_roles.up,
    down: migration_20261209_200000_user_roles.down,
    name: '20261209_200000_user_roles',
  },
];
