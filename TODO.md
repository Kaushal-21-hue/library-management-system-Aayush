# TODO: Fix React Errors in Library Management System

## Errors Identified
1. **Unrecognized `<h>` tag**: Used in RecentAddedBooks.js, ReservedBooks.js, PopularBooks.js, News.js. Should be `<h1>`, `<h2>`, etc.
2. **Invalid table structure**: `<tr>` directly under `<table>` in ReservedBooks.js. Needs `<tbody>`.
3. **404 Image error**: Broken image URL in PopularBooks.js.

## Tasks
- [ ] Fix `<h>` tags in RecentAddedBooks.js
- [ ] Fix `<h>` tags in ReservedBooks.js and add `<tbody>` to table
- [ ] Fix `<h>` tags in PopularBooks.js and fix image URL
- [ ] Fix `<h>` tags in News.js
- [ ] Test the fixes by running the application
