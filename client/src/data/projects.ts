export interface Project {
  id: string;
  title: string;
  description: string;
  featured: boolean;
  tech: string[];
}

export const projects: Project[] = [
  {
    id: "Iot-device",
    title: "Iot Ambulance Device",
    description: "Designed and implemented an IoT-based emergency healthcare system that integrates biometric authentication for real-time patient identification, achieving ~99% accuracy during ambulance transit and improving emergency response efficiency.",
    featured: true,
    tech: ["Arduino Uno", "ESP8266", "Biometric fingerprint sensor", "Embedded C", "Wi-Fi communication", "IoT cloud integration"],
  },
  {
    id: "regression model",
    title: "House-Price Prediction",
    description: "Developed a supervised machine learning regression pipeline to predict residential property prices with an R² score of 0.87 on test data.",
    featured: true,
    tech: ["Python", "Pandas", "Scikit-learn", "Linear Regression", "Numpy", "SQL"],
  },
  {
    id: "ai-model",
    title: "CogniView",
    description: "Designed and built a multi-LLM evaluation platform aggregating responses from 3+ large language models, enabling comparative scoring and validation.",
    featured: false,
    tech: ["Python", "JavaScript", "HTML/CSS", "EDA", "LLM", "RestAPI"],
  },
];
