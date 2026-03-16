const age = 30;
if (age >= 31) {
    console.log("Si, eres un bebe");
}

let favoriteNum = 7;
if (favoriteNum !== undefined) {
    console.log("favoriteNum * 2 = ", favoriteNum * 2);
}

let count = 25;
while (count ) {
    count++;
    console.log(count);
}

// Solution

for (let i = 0; i < 3; i++) {
  console.log("+------+");

  for (let j = 0; j < 3; j++) {
    console.log("| o  o |");
  }
}
