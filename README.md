[comment]: <> (netflix intro photo)
![](photos/neftlix_intro.png)

[comment]: <> (netflix intro string)
# Netflix
Hello 👋 , and welcome to our Netflix project! 📺
___
<br>

[comment]: <> (heading)
## Table of Contents:  
[comment]: <> (links and tabs)
- [Rest API:](#rest-api)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- [Users](#users)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- [Tokens](#tokens)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- [Movies](#movies)  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- [Categories](#categories)  
- [Exceptions](#exceptions) 
- [Docker (Running instructions)](#docker-running-instructions ) 
- [Coding style](#coding-style)
<br>  

## Rest API:

### Users:
---
**Description:** This route let the client excecute operations related to all users or specific user.    
**Links:**  
* [http://localhost:3000/api/users](http://localhost:3000/api/users)
    * **POST:**   
    Create a new user.
* [http://localhost:3000/api/users/:id](http://localhost:3000/api/users/:id)
    * **GET:**     
    Return detalis about a specific user.


**Example:**  
![](photos/post_user_example.png)  

**Schema:**  
![](photos/user_schema.png)


### Tokens:
---
**Description:** This route let the client authenticate his identity.

**Links:**  
* [http://localhost:3000/api/tokens](http://localhost:3000/api/tokens)
    * **POST:**   
    Gets the username and the password and return the user id.

**Example:**  
![](photos/post_token_example.png)

### Movies:
---
**Description:** This route let the client excecute operations related to all movies or specific movie.  
**Links:**  
* [http://localhost:3000/api/movies](http://localhost:3000/api/movies)
    * **POST:**   
    Create a new movie.
    * **GET:**   
    Return a list of all movies by the categories.  
    Promoted categories will apear again with up to 20 movies the user didn't watched yet.  
    In addition, a special category will apear, and show the last 20 movies the user watched, by a random order.
* [http://localhost:3000/api/movies/:id](http://localhost:3000/api/movies/:id)
    * **GET:**   
    Return the details of the movie.
    * **PUT:**   
    Replace the movie by another one.
    * **DELETE:**   
    Delete a movie.
* [http://localhost:3000/api/movies/:id/recommend/](http://localhost:3000/api/movies/:id/recommend/)
    * **POST:**   
    Add a new movie to that user on the recommendation server.
    * **GET:**   
    Return a list of a recommended movies based of the movie the user watched.
* [http://localhost:3000/api/movies/search/:query/](http://localhost:3000/api/movies/search/:query/)
    * **GET:**
    Return all the movies which one of their fields contain the word "query".

**Example:**  
![](photos/post_movie_example.png)

**Schema:**  
![](photos/movie_schema.png)


### Categories:
---
**Description:** This route let the client excecute operations related to all categories or specific category.  

**Links:**  
* [http://localhost:3000/api/categories](http://localhost:3000/api/categories)
    * **GET:**
    Return all the categories.
    * **POST:**
    Create a new category.
* [http://localhost:3000/api/categories/:id](http://localhost:3000/api/categories/:id)
    * **GET:**   
    Return the details of the category.
    * **PATCH:**   
    Update the category.
    * **DELETE:**   
    Delete a category.

**Example:**  
![](photos/post_category_example.png)

**Schema:**  
![](photos/categoy_schema.png)

## Exceptions
In cases where the command structure is valid but logically does not make sense because it does not align with the existing information about the user ID, the program will print: "404 Not Found".   
In any case where another command or an invalid command is entered, the program will print: "400 Bad Request".

## Docker (Running instructions)  
 To use and run the application, follow the instructions below:
1. Install docker and git on the machine you want to run the app on.

2. Clone the repository to your local machine using:
```bash
git clone https://github.com/barak-kababia/Netflix_P3.git
```
3. Open the terminal on the machine, on the folder Netflix_P3 we cloned, run the command: 
```bash
docker-compose build
```
 4. Run the mongoDB server by using this command:
```bash
docker-compose run -d --name mongosrv mongodb
```
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
Run the reccomendations server by using this command:
```bash
docker-compose run --name recomsrv recomserver 8080
```
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
Open a new terminal from the same directory, and run the netflix NodeJS app, using this command:
```bash
docker-compose run --name netflix nodejs
```
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
Wait a few seconds until you get the following message:
<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
**"MongoDB successfully connected"**


5. Start using the app 😉  
Use the curl calls in the bash terminal that opened following our supported [Rest API](#rest-api) calls.  
**Note:** Take in mind we start each request with http://localhost:4000/ as configured for the app. 

curl general template:
<br> 

```bash
curl -i -X [Command_Name] http://localhost:4000/api/.../ -H "[Header_Content_Type]"
```
Examples:
* curl -i -X POST http://localhost:4000/api/users/ -H "Content-Type: application/json" -d '{ "name": "reco2", "username": "r2", "password": "1", "photo": "", "movies": "" }'
* curl -i -X GET http://localhost:4000/api/movies/677d95d7ed46478b47f38e2a/recommend/ -H "user: 677d95f5ed46478b47f38e35"  
<br>


&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
When you want to stop - you can close the servers containers.   
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
To restart the mongosrv/recomsrv run:
```bash
docker start [server_container_id]
```
 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
 When you want to restart the netflix container, run:
```bash
docker start -i [netflix_container_id]
```
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
To check the needed container_id for server and client run the follow command:  

```bash
docker ps -a
```
<br>

[comment]: <> (header)
## Coding style
|Element         |Naming convention                          |Example            |
|----------------|-------------------------------------------|-------------------|
|**Class name:** |The first letter of each word is capitalized, without underscores.|`MyClass`|
|**Function name:**|The first letter of each word is capitalized, with underscores between words.|`My_First_Function`|
|**Variable name:**|All letters are lowercase, with underscores between words.|`movie_type`|
