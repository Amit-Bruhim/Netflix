# Setup
Hello 👋 , and welcome to our setup toturial! 📺  
In this toturial, you will learn how to setup the enviorment in order to use our netflix app 🙌
___
<br>

## Docker  
We are setting up the app server using Docker.  
Follow these simple steps:
<br>
1. Install Docker and Git on the machine you want to run the app on.  

2. Clone the repository to your local machine using:
```bash
git clone https://github.com/barak-kababia/Netflix_P4.git
```  
3. Open the terminal on the machine, on the folder Netflix_P4 we cloned, run the command: 
```bash
docker-compose build
```  
4. After the build is finished, run the command:
```bash
docker-compose up -d
```  
___
<br>

## React App  
To open your react app, open a web browser of your choise and run:
```bash
http://localhost:5000/
``` 
For detailed instructions on how to use the app, visit [React App Documentation](react.md).  
___
<br>

## Android App  
Install Android Studio, and open the "Netflix_Android" folder, inside "Netflix_P4".  
<br>
Create an Emulator with the following configuration: "Pixel 2 API 35".  
Use the Emulator to run the app.  
If you have your own Android device, you can connect it to your computer and use it instead of the Emulator to run the app.  
<br>
For detailed instructions on how to use the app, visit [Android App Documentation](androird.md). 
 
## Admin
In order to get admin premissions, just register with the username "Admin".

