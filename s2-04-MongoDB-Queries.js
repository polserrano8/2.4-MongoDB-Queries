//1.Escriu una consulta per mostrar tots els documents en la col·lecció Restaurants.
db.restaurants.find({});
//2.Escriu una consulta per mostrar el restaurant_id, name, borough i cuisine per tots els documents en la col·lecció Restaurants.
db.restaurants.find({},{"restaurant_id":1,"name":1,"borough":1,"cuisine":1});
//3.Escriu una consulta per mostrar el restaurant_id, name, borough i cuisine, però exclou el camp _id per tots els documents en la col·lecció Restaurants.
db.restaurants.find({},{"restaurant_id":1,"name":1,"borough":1,"cuisine":1, "_id" : 0});
//4.Escriu una consulta per mostrar restaurant_id, name, borough i zip code, però exclou el camp _id per tots els documents en la col·lecció Restaurants.
db.restaurants.find({},{"restaurant_id":1,"name":1,"borough":1,"zip code":1, "_id" : 0});
//5.Escriu una consulta per mostrar tots els restaurants que estan en el Bronx.
db.restaurants.find({"borough" : "Bronx"});
//6.Escriu una consulta per mostrar els primers 5 restaurants que estan en el Bronx.
db.restaurants.find({"borough" : "Bronx"}).limit(5);
//7.Escriu una consulta per mostrar el pròxim 5 restaurants després de saltar els primers 5 del Bronx.
db.restaurants.find({"borough" : "Bronx"}).skip(5).limit(5);
//8.Escriu una consulta per trobar els restaurants que tenen un score de més de 90.
db.restaurants.find({"grades.score" : {$gt : 90}});
//9.Escriu una consulta per trobar els restaurants que tenen un score de més de 80 però menys que 100.
db.restaurants.find({"grades.score" : {$lt:100 ,$gt : 80}});
//10.Escriu una consulta per trobar els restaurants que es localitzen en valor de latitud menys de -95.754168.
db.restaurants.find({ "address.coord.0" :  {$lt : - 95.754168}});
//11.Escriu una consulta de MongoDB per a trobar els restaurants que no preparen cap cuisine de 'American' i la seva qualificació és superior a 70 i longitud inferior a -65.754168.
db.restaurants.find({$and : [{"cuisine": {$not :   /^American\s*$/i }},{"grades.score":{$gt : 70}}, {"address.coord.0" : { $lt : -65.75}} ]});
//12.Escriu una consulta per trobar els restaurants que no preparen cap cuisine de 'American' i van aconseguir un marcador més de 70 i localitzat en la longitud menys que -65.754168. Nota: Fes aquesta consulta sense utilitzar $and operador.
db.restaurants.find( {"cuisine": {$ne : "American" }, "grades.score":{$gt : 70}, "address.coord.0" : { $lt : -65.75} });
//13.Escriu una consulta per trobar els restaurants que no preparen cap cuisine de 'American' i van obtenir un punt de grau 'A' no pertany a Brooklyn. S'ha de mostrar el document segons la cuisine en ordre descendent.
db.restaurants.find( {"cuisine": {$ne : "American" }, "grades.grade":"A", "borough" : { $ne : "Brooklyn"} }).sort({"cuisine":-1});
//15. una consulta per trobar el restaurant_id, name, borough i cuisine per a aquells restaurants que contenen 'ces' com les últimes tres lletres en el seu nom.
db.restaurants.find({"name": /.ces$/},{"restaurant_id":1,"name":1,"borough":1,"cuisine":1});
//16.Escriu una consulta per trobar el restaurant_id, name, borough i cuisine per a aquells restaurants que contenen 'Reg' com tres lletres en algun lloc en el seu nom.
db.restaurants.find({"name": /.Reg./},{"restaurant_id":1,"name":1,"borough":1,"cuisine":1});
//18.Escriu una consulta per trobar el restaurant_id, name, borough i cuisine per a aquells restaurants que pertanyen a Staten Island o Queens o Bronx o Brooklyn.
db.restaurants.find({$or: [{borough : "Staten Island"}, {borough :"Queens"}, {borough :"Bronx"}, {borough :"Brooklyn"}]},{restaurant_id:1, name: 1, borough : 1, cuisine:1});
//19.Escriu una consulta per trobar el restaurant_id, name, borough i cuisine per a aquells restaurants que no pertanyen a Staten Island o Queens o Bronx o Brooklyn.
db.restaurants.find({$and: [{borough : { "$ne" : "Staten Island"}}, {borough : { "$ne" :"Queens"}}, {borough : { "$ne" :"Bronx"}}, {borough :{ "$ne" :"Brooklyn"}}]},{restaurant_id:1, name: 1, borough : 1, cuisine:1});
//20.Escriu una consulta per trobar el restaurant_id, name, borough i cuisine per a aquells restaurants que aconsegueixin un marcador que no és més de 10.
db.restaurants.find({"grades.score" : {$lt: 10}},{"restaurant_id":1,"name":1,"borough":1, "cuisine":1});
//21.Escriu una consulta per trobar el restaurant_id, name, borough i cuisine per a aquells restaurants que preparen peix excepte 'American' i 'Chinees' o el name del restaurant comença amb lletres 'Wil'.
db.restaurants.find({{$and : [ {"name": /.Wil.$/i }, "borough": { $ne: {["Chinees" ,"American"]}}]}},{"restaurant_id":1,"name":1,"borough":1, "cuisine":1});
//24.Escriu una consulta per trobar el restaurant_id, name, adreça i ubicació geogràfica per a aquells restaurants on el segon element del array coord conté un valor que és més de 42 i fins a 52.
db.restaurants.find({"address.coord.1" : {'$gt':42.0,'$lte':52.0}},{"restaurant_id":1,"name":1,"address":1});
//27.Escriu una consulta per organitzar el nom de la cuisine en ordre ascendent i pel mateix barri de cuisine. Ordre descendent.
db.restaurants.find({}).sort({ 'cuisine' : 1 , 'borough' : -1 });
//28.Escriu una consulta per saber totes les direccions que no contenen el carrer.
db.restaurants.find({'address.street': /^$/});
//29.Escriu una consulta que seleccionarà tots els documents en la col·lecció de restaurants on el valor del camp coord és Double.
db.restaurants.find({'address.coord': {'$type' : "double"}});
