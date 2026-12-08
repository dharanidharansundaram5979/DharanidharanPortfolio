import trafficRl from "../assets/projects/traffic-rl.svg";
import loadForecasting from "../assets/projects/load-forecasting.svg";
import fraudDetection from "../assets/projects/fraud-detection.svg";

export const projectsData = [
  {
    title: "Smart Traffic Signal Control with Reinforcement Learning",

    subtitle: "Reinforcement Learning & Traffic Forecasting",

    description:
      "An RL agent that picks traffic signal phases from simulated and forecast traffic conditions. Fixed-time signals fail to adapt to real traffic, causing queues and waiting times to grow at busy junctions.",

    tech: [
      "Python",
      "Reinforcement Learning",
      "Traffic Simulation",
      "Time-Series Forecasting",
    ],

    status: "In Progress",

    deployed: "Traffic Simulation + RL Environment",

    github: "https://github.com/dharanidharansundaram5979?tab=repositories",

    demo: "",

    challenges:
      "Built a simulation modeling vehicle flow, density, queue length, and waiting time across signal phases. Combined traffic features with a forecasting model to feed upcoming conditions into the RL agent's state and benchmarked against fixed-time signals.",

    images: [trafficRl],
  },

  {
    title: "Electricity Load Forecasting with Weather Data",

    subtitle: "Time-Series Regression & Streamlit App",

    description:
      "Predicting electricity demand from historical load data and weather features including temperature, humidity, wind speed, and rainfall, served through an interactive Streamlit web application.",

    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "XGBoost",
      "Streamlit",
    ],

    status: "Completed",

    deployed: "Streamlit Web App",

    github: "https://github.com/dharanidharansundaram5979?tab=repositories",

    demo: "",

    challenges:
      "Cleaned historical data, ran EDA, engineered time and weather features, and compared Linear Regression, Random Forest, Extra Trees, Gradient Boosting, and XGBoost on MAE, RMSE, and R². Serialized the preprocessing pipeline with the best model for consistent inference.",

    images: [loadForecasting],
  },

  {
    title: "Credit Card Fraud Detection on Imbalanced Data",

    subtitle: "Imbalanced Classification & Anomaly Detection",

    description:
      "Comparing supervised and anomaly-detection approaches when fraudulent transactions represent a tiny share of the dataset, focusing on fraud-class detection over misleading raw accuracy.",

    tech: [
      "Python",
      "Scikit-learn",
      "imbalanced-learn (SMOTE)",
      "Pandas",
      "Matplotlib",
      "Seaborn",
    ],

    status: "Completed",

    deployed: "Jupyter Notebook / ML Pipeline",

    github: "https://github.com/dharanidharansundaram5979?tab=repositories",

    demo: "",

    challenges:
      "Performed EDA and data-quality checks, handled severe class imbalance using SMOTE with Logistic Regression, and compared against Isolation Forest using Precision, Recall, F1-Score, Confusion Matrix, ROC-AUC, and PR-AUC.",

    images: [fraudDetection],
  },
];
