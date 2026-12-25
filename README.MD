# StockFlow

Stock flow is an enterprise level warehouse and inventory management system..

## Daily Development Log

### Day 1

- This is the day of dev of stockflow the biggest project of my learning journey so far.
- project setup and and folder structure 
- this is my first project in TypeScript so it will be challenging becasue this project is already huge and with TS it becomes more complicated 
- after two days of all the documentation and understanding of the project today i officailly started building it.
- first of all connected to database 
- setup express and configure it
- then created the user model schema with proper TS interfaces and enums


**In Progress:** user's modle and validation

**Challenges:** As this is my project with TypeScript so it was a little bit of confusing i will say
the interfaces and the generics and then the types of different packages like mongooose bcrypt express etc.

---


### Day 2

- started it off from the user validation added the zod validation for user.
- added the email service provider using Brevo service to send email to employees for their verification and other things
- added two util function one to generate random Id for employee and one to generate temporary password for employees this will be temporary password which will be changed instantly once user is created by Admin.
- wrote a seed script to add Admin user manually 
- added few more util files like AsyncHandler, ApiResponse and ApiError handler


**In Progress:** Tomorrow i will finally write my first controller the user registration controller after that long setup and configuration

**Challenges:** I wouldn't say challenging but TS is a bit confusing for me right now.

---

### Day 3 

- I was suppose to start with register controller but then i hit that for register controller only admin can create user and for it we will have to protect that route to check token and is the login user admin or not so, i decided to start with login controller first.
- created the login controller and added another utility function to generate OTP code 
- I added MFA after login the user will also be verified with otp so i wrote an otp handler to verify that otp 
- also created two html templates to send emails 
- after verifying created the token and set cookies 
- then added two middlewares one to verify token and set user in req.user second to check admin and one more error middleware to handle errors globally 


**In Progress:** the login and OTP verification controllers are working perfectly now finally tomorrow i will test the create user controller the function is ready just need to test it in postman.

**Challenges:** Today i learned few more things about why TS is good for development i was writing the function ot verify token then adding the user to req object but TS doesn't allow because there is no user in res object plain JS allows this because it modifies the objects globally without telling us but TS prevents this it says firs Modify the request object manually then use this. 

---


### Day 4

- Started with the testing of create User controller and it worked perfectly.
- so now more than half of authentication is complete.
- I added two more controllers for forgot password one will create a reset link and also generate a token and its expiry and save to db and then send that reset link to user via email
- the second controller will receive that token and new password from user the token will come from the url the controller will validate the token and then password also checks the expiry time after all the validation it updates the password
- for tokens i added a simple token which lives for 5 days but its not a good approach for production so now im moving to access and refresh token 
- added two functions in utils to generate both tokens 
- then in otpVerify controller instead of setting one token i set two tokens in cookies one access and other refresh token


**In Progress:** The access and refresh token is in progress will complete it tomorrow 

**Challenges:** No challenges but a new concept to learn. I never used access and refresh tokens concept before so its a new thing to learn 

---

### Day 5

- Finally wrapped up the Complete Authentication
- finished the Access and Refresh token for now i was just doing like add two tokens after OTP is verified
- But now i updated few things to make it like production level i added a new schema/model for refreshSession becasue i wanna use token rotation functionality
- changed the refresh toeken generator function now it returns a new jti an unique id which i will use in refreh token controller for security purpose
- now after otp and email is verified we generate two tokens add to cookies but before store the refresh token session in db
- Added a new controller To refreh tokens now whenever the access token is expired frontend auto hits that refresh API it checks the refresh-token validate it and then revoke that token and create and add two new tokens and also add a new session doc for new refresh token 
- added token rotation and token reuse detection i added a new field familyId in refreshSession
now whenever user logs in this field is there inside session 
- and now whenever refresh endpoint hits it will generate new tokens and add a new document of refreshSession but with same familyId because we will use that familyId whenever revoked token reuse detected we will revoke all the tokens with that particular familyId
- added a changePassword controller and a logout cntroller when user logsOut we will also revoke the refresh token in db as well and clear both cookies.


**In Progress:** Finally wrapped up the Auth flow a production level auth control

**Challenges:** It was a great expereince to implement an Access and Refresh token control learned many new concepts in the process.

---


### Day 6

- Today i started with a new module as our user Auth module was completed, so today i started with wareHouse module
- first of all design its DB structure and implement it
- added its zod validation and a util file to generate unique code names for our wareHouses
- added controllers like create wareHouse and getAll WH, update status or multiple fields
- Define routes for these particular controllers, and only admin can access these routes



**In Progress:** WareHouse module it was a short but very important module which i completed today.

**Challenges:** Today i learned a few new things as well like that code generator and that regex to match in the DB
---

### Day 7

- Started with a new module the most important product module
- added its schema and the zod validation
- created two util functions one to generate sku for products and other to format zod errors
- setup cloudinary and multer to handle the images of products
- added the controllers for now i only added five controllers to create product, get all or single product
update status and update all filds or few fields controller
- added routes for particular controllers
- added inventory model and its zod validation


**In Progress:** Module three the product module is completed, and the inventory module is in its initial phase.

**Challenges:** at first the cloudinary was giving error it was a credential error which i fixed and other issue was the zod it was giving weird errors so i fixed it by adding a function which formats those errors
---

### Day 8

- Moved to fourth module inventory 
- started with the inventory controllers added createn Inventory, get inventory by product ID and get by
warehouse ID and update status and reorder level
- also added a special route to adjust quantity of inventory
- added routes and tested them in postman
- now moved to the most interesting module of this project the stock movement module
- this module will log every movement of stock inside warehouse any product sold arrived or moved it will keep its record who moved it how much and why everything
- added its schema and enums

**In Progress:** Stock movement is in progress for now and this is the most interesting part of this project.

**Challenges:** No challenges for now but learning a lot of new concepts.
---


### Day 9

- Added the stock movement util function which logs every movement of stock inside or outside warehouse
- tested the stock movement util func with the inventory adjust api
- added some routes for stock movement three simple read routes and one dynamic route which filters on the basis of incoming query parameters
- added pagination and filtering route with limits and page numbers handling 
- moved to the orders module designed its schema and added its validation
- wrote its first controller the create order controller its not just creating order its doing multiple 
tasks fromm validating to checking the inventory then updating inventory and creating order and then in last creating stock movement


**In Progress:** Order module is in progress

**Challenges:** New concepts are always challenging pagination and filtering was new for me so it looked confusing at first but then i got the concept. Then the order creation controller it was doing lot of jobs not just one there were 4 DB collections were involved in this one controller.

---



### Day 10

- Added few more controllers of order module 
- updated the create order controller added the mongoDB transactions in it. its an advance mongodb concept
it states either all db operations suceed or all fails 
- created the cancel order controller again it requires more than just updating the status whenever an order is cancelled we validate it gets its products quantity find inventories update inventory then create stock movements
- also added pagination util function and used it in fetch all orders with pagination and filtering
- after completing the order module added the invoices module it is related to orders
- added its schema and created a util function and added it inside create order controller so whenver a new order is created an invoice will also be generated with it for the user 
- added few controllers for invoices like get single invoice or get all by filtering
- then started the audit logs module this module will log every action inside warehouse it is different from stock movements, movements were only for stock changing but the audit logs are for every action like new product or order or inventory created or updated or user blocked, this module will log it like what happen who did it and why and when 
- added its schema and again a util function for audit logs as well because we will be using it in most of the other modules.


**In Progress:** Audit logs module is in progress

**Challenges:** mongoDB transaction an interesting concept of dbs, and it was easy and straight forward to implement, audit logs is also a new concept for me like keep the record if any activity or action happens in warehouse.

---



### Day 11

- Started with injecting the audit log function inside different controllers to log different actions
- added two controllers for audit log one to get single and other to get all with pagination and filtering
- moved to the next module the purchase orders added its schema and validation
- created its different controllers like create get all or cancel PO 
- also injected the audit log function inside these controllers to log the actions
- added the approve and update controllers and also added its routes and tested all the six controllers
- then moved to next module the shipments which completes the PO
- added its schema and zod validation.

**In Progress:** Shipment's structure is in progress will start with its first controller tomorrow.

**Challenges:** no challenges but new concepts i would say new experiences like transaction pagination filtering and indexes still lot of new things to learn in this project.

---


### Day 12

- after adding the model and validation of shipment created its first controller
- the receive shipment controller it doesn't just receive shipment but also validates it with the PO
matches the quantities calculate usable and missing Qty check inventory update if exist create new one
if inventory for any product not found
- it also creates the stock movements and audit log and i also injected the mongoDB transaction in this controller
- added two more controller like get single shipment by id and all by pagination and filtering
- after that moved to the next module the suppliers module added its schema and validation
- supplier are linked with purchase orders so whenever a new PO is created it will be linked with a supplier and also when a shipment is received it will be linked with that supplier as well
- added few controllers for suppliers like create, get all, get single, update and update status
and get all by filtering and pagination and injected the audit log function as well
- added different rate limiters a global one for all routes and a specific one for login and otp verification and forgot password and reset password routes with different limits and time windows

**In Progress:** so finally the version 1.0 of backend is completed and now i will move to the frontend part of this project which is also a huge part of this project. then will come back to backend and add more advance features. 

**Challenges:** there were few challenges like the receive shipment controller was a bit complex because it was doing multiple jobs and also the mongoDB transaction was a new concept for me so it took some time to understand and implement it. but overall it was a great learning experience.
I learned a lot of new things in this version of Backend like mongoDB transactions, pagination, filtering, indexes, rate limiting, audit logs, stock movements, and many more.

---


### Day 13

- I'm back after ages i was busy in some stuff for a week maybe but now back at it
- Started the frontend Phase installed required dependencies and created the four layer folder structure
- after crating the folder structure decided the design of our dashboard as it is a huge dashboard we can't decide it all at once so will implement its design and make changes as we go 
- created the dashboard layout file and divided the portions like sidebar navbar and main content
- added a file in components/shared the Sidebar file as it will be a shared file
- created the sidebar a professional working sidebar which is responsive as well.

**In Progress:** Dashboard layout is in progress

**Challenges:** Frontend styling and designing is always been a challenge for me i'm not a frontend guy who likes styling but i gotta do this and will accept it as a challenge.

---

### Day 14

- After creating the sidebar moved to the right section of dashboard and added the navbar
- after navbar added two more sections to right side but this time inside main content
added a page header and then the stat cards all these are shared components
- after these added four more sections in that main content area like inventory overview recent activites
top products and warehouse stock level
- used tables for the top products and inventory overview will enhance it visually but later.
- seperated the components of main section created a seperate page dashboardPage then added those pages in it.
- after that setup the react router dom and created few basic routes for testing

**In Progress:** Next will be auth layout 

**Challenges:** It was good styling experience while styling the layout and the sidebar and navbar but the main content was a bit challenging because it has multiple sections and each section has its own components so it was a bit confusing to style it properly but overall it was a good experience.

---


### Day 15

- After the basic setup of react router moved to design the auth module UI
- added different pages of auth like loginPage, verify OTP page, forgot password and reset Password page.
- added a timer for the verify opt page for resend otp code
- added the forgot password and reset password pages with proper validation and error handling
- also added the api calls for login, verify otp, forgot password and reset password pages
- added the auth layout and added the routes for these pages in react router dom
- added the create user page and its form and validation and api call for it
- implemented and tested all the auth pages and their functionality in the frontend with backend api calls and error handling and validation

**In Progress:** Auth module is in progress will add few more features to it.

**Challenges:** No challenges but it was a good experience to implement the auth module in the frontend with proper validation and error handling and api calls.

---


### Day 16

- After the basic implementation of auth routes then move to the refresh token functionality so whenever the access token is expired the token will be refreshed automatically using the refresh token so it was a bit complex task but its done now and logout functionality is also added
- then move to the Products module designed its UI basic components with dummy data
- after finishing the UI connected it to the backend 
- added the different APIs for products like create, get all, get single, update and update status
- after that added the search and filter functionality for products and also added the pagination for it
- then added the funtionality of view single product and also added the edit product functionality with proper validation and error handling

**In Progress:** Product module is in its last stages will complete it soon.

**Challenges:** The refresh token functionality was a bit complex task because it requires to handle the access token and refresh token properly and also handle the errors and validation properly but overall it was a good experience to implement it. The product module was also a bit complex because it requires to handle the different APIs and also handle the search, filter and pagination properly but overall it was a good experience to implement it.

---


### Day 17

- Also added the search and filter functionality for products and also added the pagination for it
- After the product module completed moved to the warehouse module designed its UI and added the different APIs for it like create, get all, get single, update and update status
- designed its different components like warehouse list, warehouse details and warehouse form for create and edit
- added the search and filter functionality for warehouse list and also added the pagination for it
- then added the funtionality of view single warehouse

**In Progress:** Warehouse module is in its last stages will complete it soon.

**Challenges:** I got to learn new things like how to handle the search and filter functionality properly and also how to handle the pagination properly in frontend.

---


### Day 18

- After the warehouse module completed moved to the inventory module designed its UI and added the different APIs for it like create, get all, get single, update and update status
- Designed its different components like inventory list, inventory search and filter, inventory details and inventory form for edit
- added the search and filter functionality for inventory list and also added the pagination for it
also added the view single inventory
- then added the adjust inventory functionality with proper stock movement and audit log functionality
- in the end added the create inventory page with proper listing of products and warehouses and to choose from dropdown to create a new inventory for them


**In Progress:** Inventory module is complete now.

**Challenges:** Again it was the same thing like search and filter and pagination but it was a good experience to implement it again.

---


### Day 19

- After the inventory moved to the Purchase order module first designed its UI components then added their functionality with proper api calls and error handling and validation
- added the search and filter functionality for purchase order list and also added the pagination for it
- also handled the listing of POs with backend sending proper data after using the aggregation and lookup in the backend
- then handled the different status actions of POs and integrated their APi calls



**In Progress:** PO module.

**Challenges:** Writing a proper aggregation and lookup in the backend was a bit complex and also handling the different stauts actions of POs was interesting.

---


### Day 20

- After handling the status actions of POs moved to its other pages like create PO page and view single PO page
- after that moved to the Suppliers module added its basic structure and designed its UI components
- then added the actual values of those components integrated the search and filter functionality 
- after that added the suppliers lisitng which lists the suppliers with filtering and pagination
- all these pages are also connected with their actual API calls and backend 


**In Progress:** Supplier module.

**Challenges:** The PO was a bit different from others as it had different status but the Supplier module is also similar to what we have been doing so far.

---

### Day 21

- Then added the create supplier page and finsihed the supplier module
- then moved to the most important and a bit complex module the Shipments module
- added its basic structure and designed its UI components
- then divided the shipment module into two parts one is the shipments list and other is the receive shipment section
- one section lists all the shipments with their status and other details and the other section is used to receive the shipments and update their status and also update the inventory and stock movements and audit logs
- completed the list shipments section with its filtering and pagination


**In Progress:** Shipmnent module.

**Challenges:** handling two things in one module like shipments and POs together was really interesting thing to do the last part of this module which is receive shipments is also interesting part. 

---


### Day 22

- After the Shipment list section completed moved to the receive shipment section designed its UI components and added the functionality to receive shipments and update their status and also update the inventory and stock movements and audit logs
- then move to the remaining modules like orders and invoices and audit logs and stock movements and added their basic structure and designed their UI components
- added their basic functionality like searching filtering creating and listing and viewing their details and also added the pagination for them
- after completing the basic structure of all the modules moved to the final part of this project which is the dashboard and its different sections like inventory overview, recent activities, top products and warehouse stock level update them with acutal data.


**In Progress:** Now its time to polish the Project.

**Challenges:** it was really good experience of implementing all these modules and their things like searching and listing all these were new things for me so it was a good experience now will move to the another interesting part which is making this project professional.

---
