async function calculateScore() {
  let zipcode = document.getElementById("zipcode").value;
  let spending = parseInt(document.getElementById("spending").value) || 0;
  let payment = document.getElementById("payment").value;

  let resultDiv = document.getElementById("result");
  let explanationDiv = document.getElementById("explanation");

  if (!zipcode) {
    resultDiv.innerText = "Please enter a ZIP code.";
    return;
  }

  let url = `https://api.census.gov/data/2022/acs/acs5?get=B19013_001E&for=zip%20code%20tabulation%20area:${zipcode}`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    let income = parseInt(data[1][0]);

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

  } catch (error) {
    resultDiv.innerText = "Error fetching data. Try another ZIP code.";
    explanationDiv.innerText = "";
    console.error(error);
  }
}