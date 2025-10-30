let mysql=require("mysql")
let util=require("util")
let con=mysql.createConnection({
    "host":"bbu0yhpxzguwfmb8qrno-mysql.services.clever-cloud.com",
    "database":"bbu0yhpxzguwfmb8qrno",
    "user":"u9jywcwvvpw1ojjz",
    "password":"QLaJRVprn3omYZgajpSJ"
})
module.exports=util.promisify(con.query).bind(con);
