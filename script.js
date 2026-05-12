const incomeData = {
  "10001": 88526,
  "10002": 41248,
  "10003": 143518,
  "10004": 201250,
  "10005": 245417,
  "10006": 187188,
  "10007": 250001,
  "10009": 81648,
  "10010": 128149,
  "10011": 146250,
  "10012": 127679,
  "10013": 168750,
  "10014": 169583,
  "10016": 123981,
  "10017": 123438,
  "10018": 128750,
  "10019": 104906,
  "10021": 140179,
  "10022": 135080,
  "10023": 131122,
  "10024": 121801,
  "10025": 104646,
  "10026": 69167,
  "10027": 58389,
  "10028": 133750,
  "10029": 45663,
  "10030": 43250,
  "10031": 55958,
  "10032": 47189,
  "10033": 62241,
  "10034": 63750,
  "10035": 39643,
  "10036": 98750,
  "10128": 118438,

  "10451": 32636,
  "10452": 32758,
  "10453": 40167,
  "10454": 30500,
  "10455": 33281,
  "10456": 31761,
  "10457": 34750,
  "10458": 38750,
  "10459": 36534,
  "10460": 35611,
  "10461": 70000,
  "10462": 52279,
  "10463": 71875,
  "10464": 93438,
  "10465": 87750,
  "10466": 63250,
  "10467": 50348,
  "10468": 41000,
  "10469": 82656,
  "10470": 84250,
  "10471": 132188,
  "10472": 36190,
  "10473": 58491,
  "10474": 31250,
  "10475": 61250,

  "11101": 104886,
  "11102": 85511,
  "11103": 89286,
  "11104": 73295,
  "11105": 102321,
  "11106": 87917,

  "11201": 144063,
  "11203": 68463,
  "11204": 61518,
  "11205": 74911,
  "11206": 56711,
  "11207": 50638,
  "11208": 47813,
  "11209": 94250,
  "11210": 74196,
  "11211": 104802,
  "11212": 43625,
  "11213": 54417,
  "11214": 71329,
  "11215": 133125,
  "11216": 70134,
  "11217": 119844,
  "11218": 85750,
  "11219": 53448,
  "11220": 67361,
  "11221": 61875,
  "11222": 108750,
  "11223": 62432,
  "11224": 39792,
  "11225": 74107,
  "11226": 57366,
  "11228": 86667,
  "11229": 74844,
  "11230": 68824,
  "11231": 127917,
  "11232": 52273,
  "11233": 53611,
  "11234": 94167,
  "11235": 62462,
  "11236": 76563,
  "11237": 68917,
  "11238": 108125,
  "11239": 50938,

  "11354": 67039,
  "11355": 59173,
  "11356": 85938,
  "11357": 103750,
  "11358": 96184,
  "11360": 89219,
  "11361": 105833,
  "11362": 110625,
  "11364": 97019,
  "11365": 84625,
  "11366": 93125,
  "11367": 73864,
  "11368": 58198,
  "11369": 61250,
  "11370": 76161,
  "11372": 62500,
  "11373": 68068,
  "11374": 84643,
  "11375": 101964,
  "11377": 72067,
  "11378": 82232,
  "11379": 95893,
  "11385": 81488,

  "11411": 87679,
  "11412": 83393,
  "11413": 103750,
  "11414": 87721,
  "11415": 74432,
  "11416": 68125,
  "11417": 73625,
  "11418": 72000,
  "11419": 68250,
  "11420": 75139,
  "11421": 73824,
  "11422": 81111,
  "11423": 79091,
  "11426": 101250,
  "11427": 104250,
  "11428": 86354,
  "11429": 89643,
  "11691": 51750,
  "11692": 61250,
  "11693": 75536,
  "11694": 92917
};

function calculateScore() {
  let zipcode = document.getElementById("zipcode").value;
  let spending = parseInt(document.getElementById("spending").value) || 0;
  let payment = document.getElementById("payment").value;

  let resultDiv = document.getElementById("result");
  let explanationDiv = document.getElementById("explanation");

  if (!zipcode) {
    resultDiv.innerText = "Please enter a ZIP code.";
    return;
  }

  let income = incomeData[zipcode];

  if (!income) {
    resultDiv.innerText =
      "ZIP code not found in local dataset.";
    explanationDiv.innerText = "";
    return;
  }

  let score = 600;
  let factors = [];

  if (payment === "good") {
    score += 100;
    factors.push("Strong payment history (+100)");
  } else if (payment === "average") {
    score += 20;
    factors.push("Average payment history (+20)");
  } else {
    score -= 100;
    factors.push("Poor payment history (-100)");
  }

  if (spending > 3000) {
    score += 50;
    factors.push("High monthly spending (+50)");
  } else if (spending < 1000) {
    score -= 30;
    factors.push("Low monthly spending (-30)");
  }

  let biasMessage = "";

  if (income < 50000) {
    score -= 80;
    factors.push("Area income adjustment (-80)");
    biasMessage =
      "Your ZIP code is associated with a lower median income, which reduced your score.";
  } else if (income > 100000) {
    score += 50;
    factors.push("Area income advantage (+50)");
    biasMessage =
      "Your ZIP code is associated with a higher median income, which increased your score.";
  } else {
    factors.push("Moderate area income (no major adjustment)");
  }

  resultDiv.innerText =
    `Estimated Credit Score: ${score}\nMedian Income (ZIP ${zipcode}): $${income}`;

  explanationDiv.innerText =
    "How your score was calculated:\n\n" +
    factors.join("\n") +
    "\n\n" +
    biasMessage +
    "\n\n" +
    "⚠️ This is a simulation. Real-world algorithms often use similar proxy variables (like income and location), which can reinforce inequality without explicitly using race.";
}
