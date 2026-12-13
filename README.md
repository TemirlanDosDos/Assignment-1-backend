# Lost & Found

Assignment 1, Web Technologies 2

Temirlan Dosmukhambetov, IT-2502

Simple server on Node.js without Express. You can see found items on campus and add new ones.

## How to run

npm start

Open http://localhost:3000

## API

- GET /api/items - all items
- GET /api/items?category=electronics - filter by category
- GET /api/items/:id - one item
- POST /api/items - add new item

## Files

- server.js - starts the server
- modules/storage.js - read and write items.json
- modules/router.js - routes
- modules/validator.js - check data for POST
- modules/logger.js - logs to terminal and logs/requests.log
- modules/static.js - html, css, js files
- modules/http-utils.js - json responses
- data/items.json - data
- public/ - frontend

## Screenshots

Server start

![npm start](images/npm-start.png)

Main page

![main page](images/main-page.png)

GET /api/items

![all items](images/api-items.png)

GET /api/items?category=electronics

![filter](images/api-filter.png)

GET /api/items/3

![one item](images/api-item-by-id.png)

Unknown page

![404](images/not-found.png)

Error from server when form is empty

![form error](images/form-error.png)

New item added

![item added](images/form-added.png)

Filter on page

![page filter](images/page-filter.png)

logs/requests.log

![log file](images/requests-log.png)
