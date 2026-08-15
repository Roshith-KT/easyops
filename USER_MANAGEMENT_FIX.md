# EasyOps User Management Fix

This version fixes the production user-management save problem.

## What changed

- Added dedicated `POST /api/users` user-creation endpoint.
- Added `PATCH /api/users/{staff_id}` for profile/access/mobile updates.
- Added `POST /api/users/{staff_id}/password` for administrator password resets.
- Added `DELETE /api/users/{staff_id}` for safe soft deletion.
- The frontend no longer sends the complete browser user list when creating a new user.
- Existing users no longer need to expose a plaintext password to update their profile/access data.
- Legacy `/api/users/sync` remains for compatibility, but it no longer disables users missing from a browser payload.
- Frontend JavaScript cache-busting version was updated to force the new bridge/app code to load.

## Render deployment

Push the contents of this project to the GitHub repository connected to Render and deploy the new commit.

Do not delete or recreate the existing PostgreSQL database.

After deployment, hard-refresh the browser and create a test user using a password of at least 10 characters.

Example:

- Staff ID: `test001`
- Password: `TestUser@123`

Then refresh and verify that the user remains listed and can log in from another browser/device.
