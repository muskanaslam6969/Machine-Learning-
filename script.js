
const terms = [
  ["Machine Learning","Fundamentals","Computers learn patterns from data."],
  ["Artificial Intelligence","Fundamentals","Technology that enables machines to perform intelligent tasks."],
  ["Dataset","Fundamentals","A collection of information used for training."],
  ["Features","Fundamentals","Input variables used for predictions."],
  ["Target Variable","Fundamentals","The output a model predicts."],
  ["Algorithm","Fundamentals","Steps used to solve a problem."],
  ["Model","Fundamentals","A trained system that makes predictions."],
  ["Prediction","Fundamentals","An estimated output from a model."],
  ["Supervised Learning","Learning Types","Learning from labeled data."],
  ["Unsupervised Learning","Learning Types","Finding patterns without labels."],
  ["Reinforcement Learning","Learning Types","Learning through rewards and feedback."],
  ["Classification","Learning Types","Predicting categories."],
  ["Regression","Learning Types","Predicting numerical values."],
  ["Data Collection","Data Preparation","Gathering relevant information."],
  ["Data Cleaning","Data Preparation","Correcting inaccurate or duplicate data."],
  ["Data Preprocessing","Data Preparation","Preparing raw data for a model."],
  ["Missing Values","Data Preparation","Empty or unavailable data entries."],
  ["Feature Selection","Data Preparation","Choosing useful input variables."],
  ["Data Splitting","Data Preparation","Dividing data into training and testing sets."],
  ["Training Data","Data Preparation","Data used to train a model."],
  ["Testing Data","Data Preparation","Data used to evaluate a model."],
  ["Logistic Regression","Algorithms","An algorithm used for classification."],
  ["Decision Tree","Algorithms","A model based on decision rules."],
  ["Random Forest","Algorithms","Combining multiple decision trees."],
  ["Gradient Boosting","Algorithms","Building models sequentially to improve results."],
  ["Random Forest Regressor","Algorithms","Predicting numerical values using decision trees."],
  ["Cross-Validation","Evaluation","Evaluating a model using different data splits."],
  ["Accuracy","Evaluation","Percentage of correct predictions."],
  ["Precision","Evaluation","How many predicted positive cases are truly positive."],
  ["Recall","Evaluation","How many actual positive cases are identified."],
  ["F1-Score","Evaluation","A combined measure of precision and recall."],
  ["Macro F1-Score","Evaluation","Average F1-score across classes."],
  ["Confusion Matrix","Evaluation","A table comparing actual and predicted classes."],
  ["Mean Absolute Error (MAE)","Evaluation","Average absolute prediction error."],
  ["Root Mean Squared Error (RMSE)","Evaluation","An error measure that emphasizes larger errors."],
  ["Overfitting","Model Concepts","When a model fits training data too closely."],
  ["Underfitting","Model Concepts","When a model fails to learn important patterns."],
  ["Synthetic Data","Model Concepts","Artificially generated data."],
  ["Risk Classification","Project Applications","Grouping products into risk categories."],
  ["Waste Estimation","Project Applications","Estimating potential food waste."]
];

const STORAGE_KEY = "mlPortfolioLearnedTermsV1";
let learned = new Set();

try {
  learned = new Set(
    JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
  );
} catch (error) {
  learned = new Set();
}

const grid = document.getElementById("termGrid");
const search = document.getElementById("searchInput");
const category = document.getElementById("categoryFilter");
const status = document.getElementById("statusFilter");

function save() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...learned])
  );
}

function updateStats() {
  const done = learned.size;
  const remaining = terms.length - done;
  const percent = Math.round((done / terms.length) * 100);

  document.getElementById("totalCount").textContent = terms.length;
  document.getElementById("learnedCount").textContent = done;
  document.getElementById("remainingCount").textContent = remaining;
  document.getElementById("completionCount").textContent = percent + "%";
  document.getElementById("progressLabel").textContent = percent + "% completed";
  document.getElementById("progressFill").style.width = percent + "%";
}

function render() {
  const query = search.value.trim().toLowerCase();
  const selectedCategory = category.value;
  const selectedStatus = status.value;

  const filtered = terms
    .map((term, index) => ({ term, index }))
    .filter(({ term, index }) => {
      const isLearned = learned.has(index);

      return (
        (!query || term.join(" ").toLowerCase().includes(query)) &&
        (selectedCategory === "all" || term[1] === selectedCategory) &&
        (selectedStatus === "all" ||
          (selectedStatus === "learned" ? isLearned : !isLearned))
      );
    });

  grid.innerHTML = "";

  filtered.forEach(({ term, index }) => {
    const isLearned = learned.has(index);

    const card = document.createElement("article");
    card.className = "term-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const cat = document.createElement("span");
    cat.className = "category";
    cat.textContent = term[1];

    const badge = document.createElement("span");
    badge.className = "status" + (isLearned ? " learned" : "");
    badge.textContent = isLearned ? "Learned" : "Remaining";

    top.append(cat, badge);

    const title = document.createElement("h3");
    title.textContent = term[0];

    const description = document.createElement("p");
    description.textContent = term[2];

    const button = document.createElement("button");
    button.className = "status-btn" + (isLearned ? " done" : "");
    button.type = "button";
    button.textContent = isLearned
      ? "✓ Mark as remaining"
      : "+ Mark as learned";

    button.addEventListener("click", () => {
      if (learned.has(index)) {
        learned.delete(index);
      } else {
        learned.add(index);
      }

      save();
      render();
      updateStats();
    });

    card.append(top, title, description, button);
    grid.appendChild(card);
  });

  document.getElementById("emptyState").hidden = filtered.length !== 0;
}

search.addEventListener("input", render);
category.addEventListener("change", render);
status.addEventListener("change", render);

render();
updateStats();
