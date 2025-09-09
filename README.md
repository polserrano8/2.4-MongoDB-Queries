 S2.04 - MongoDB Queries

---
  
# 🎯 Objectives

- Understand how NoSQL works.
- Understand differences between NoSQL & SQL / UnstructuredDB & StructuredDB.
- How mongoDB compass is used to create databases and query them from the commandline mongosh.
- Learn the query languange for mongoDB.

---

# 📝 Queries to be performed

The following queries have to be performend in MongoDB in order to extract the necessary information.

1.Write a query to display all the documents in the Restaurants collection.

2.Write a query to display the restaurant_id, name, borough and cuisine for all the documents in the Restaurants collection.

3.Write a query to display the restaurant_id, name, borough and cuisine, but exclude the field _id for all the documents in the Restaurants collection.

4.Write a query to display restaurant_id, name, borough and zip code, but exclude the field _id for all the documents in the Restaurants collection.

5.Write a query to display all the restaurants located in the Bronx.

6.Write a query to display the first 5 restaurants located in the Bronx.

7.Write a query to display the next 5 restaurants after skipping the first 5 from the Bronx.

8.Write a query to find the restaurants that have a score greater than 90.

9.Write a query to find the restaurants that have a score greater than 80 but less than 100.

10.Write a query to find the restaurants located at a latitude value less than -95.754168.

11.Write a MongoDB query to find the restaurants that do not prepare any cuisine of 'American', have a grade score higher than 70, and longitude less than -65.754168.

12.Write a query to find the restaurants that do not prepare any cuisine of 'American', scored more than 70, and are located at a longitude less than -65.754168. Note: Do this query without using the $and operator.

13.Write a query to find the restaurants that do not prepare any cuisine of 'American', obtained a grade of "A", and do not belong to Brooklyn. The documents should be displayed sorted by cuisine in descending order.

14.Write a query to find the restaurant_id, name, borough and cuisine for those restaurants that contain 'Wil' as the first three letters in their name.

15.Write a query to find the restaurant_id, name, borough and cuisine for those restaurants that contain 'ces' as the last three letters in their name.

16.Write a query to find the restaurant_id, name, borough and cuisine for those restaurants that contain 'Reg' as three letters anywhere in their name.

17.Write a query to find the restaurants that belong to the Bronx and prepare either American or Chinese dishes.

18.Write a query to find the restaurant_id, name, borough and cuisine for those restaurants that belong to Staten Island, Queens, Bronx or Brooklyn.

19.Write a query to find the restaurant_id, name, borough and cuisine for those restaurants that do not belong to Staten Island, Queens, Bronx or Brooklyn.

20.Write a query to find the restaurant_id, name, borough and cuisine for those restaurants that achieved a score not more than 10.

21.Write a query to find the restaurant_id, name, borough and cuisine for those restaurants that prepare fish, except 'American' and 'Chinese', or whose name begins with the letters 'Wil'.

22.Write a query to find the restaurant_id, name, and grades for those restaurants that achieved a grade "A" and a score of 11 on the study date ISODate "2014-08-11T00:00:00Z".

23.Write a query to find the restaurant_id, name, and grades for those restaurants where the 2nd element of the grades array contains a grade "A" and score 9 on the date ISODate "2014-08-11T00:00:00Z".

24.Write a query to find the restaurant_id, name, address and geographical location for those restaurants where the second element of the coord array contains a value greater than 42 and up to 52.

25.Write a query to sort the restaurant names in ascending order along with all the columns.

26.Write a query to sort the restaurant names in descending order along with all the columns.

27.Write a query to sort the cuisine names in ascending order, and for the same cuisine, by borough in descending order.

28.Write a query to find all the addresses that do not contain the street.

29.Write a query to select all the documents in the restaurants collection where the value of the coord field is Double.

30.Write a query to select the restaurant_id, name and grade for those restaurants that return 0 as the remainder after dividing the score by 7.

31.Write a query to find the restaurant name, borough, longitude, latitude and cuisine for those restaurants that contain 'mon' as three letters anywhere in their name.

32.Write a query to find the restaurant name, borough, longitude, latitude and cuisine for those restaurants whose name begins with the first three letters 'Mad'.
  

---

## 🏆 Level Certification  
| Level  | Requirement |
|--------|-------------|
| **1** | 17 correct queries|
| **2** | 17–25 correct queries|
| **3** | >25 correct queries|

---

## 💻 Technologies Used  

- **MongoDB compass** → no relational DB visualization tool & noSQL queries  
- **Git** → version control  

---

## 📋 Requirements  
- MongoDB Compass - Minimum version: 1.46.7
- Mongosh  

---

### 🛠️ Setup

1. Download the schema to create the database (e.g., `restaurants.js`)
3. Run the script in Mongosh to create the database.
2. Use MongoDB Compass/Mongosh for testing.

---

## 🔗 Contributions
The project ignores `.idea/`, `.out/`, `.iml`.

1. Fork the repository
2. Create a new branch: `git checkout -b feature/NewFeature`
3. Make your changes and commit them: `git commit -m 'Add New Feature'`
4. Push the changes to your branch: `git push origin feature/NewFeature`
5. Open a pull request

