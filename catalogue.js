/* CINEVERSE CATALOGUE — built-in sample titles, shown until your Supabase catalogue loads.
   Once Supabase is connected, add real titles from the Admin page and delete these samples.
   Fields: id (unique, url-safe), cat (anime|movies|cartoons|donghua|kdrama), type (movie|series),
   title, genres[], synopsis, image ("" = gradient art), year (optional), featured, mature. */
window.CATALOGUE = [
 {"id":"sample-movie","cat":"movies","type":"movie","title":"Sample Movie","genres":["action","drama"],"synopsis":"This is a sample title. Replace it from the Admin page.","image":"","year":2024,"featured":true,"mature":false},
 {"id":"sample-anime","cat":"anime","type":"series","title":"Sample Anime","genres":["fantasy","adventure"],"synopsis":"This is a sample title. Replace it from the Admin page.","image":"","year":2024,"featured":false,"mature":false},
 {"id":"sample-kdrama","cat":"kdrama","type":"series","title":"Sample K-Drama","genres":["drama"],"synopsis":"This is a sample title. Replace it from the Admin page.","image":"","year":2024,"featured":false,"mature":false}
];
