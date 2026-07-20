function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}

function sendEmail(user) {
  var query = "SELECT * FROM users WHERE id = " + user.id;
  db.run(query);
}

module.exports = { calculateTotal, sendEmail };