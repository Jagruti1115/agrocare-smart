# 🌱 AI-Based Plant Disease Detection System | AgroCare Smart

An AI-powered plant disease detection system that uses Deep Learning and Computer Vision to identify plant diseases from leaf images and provide relevant disease information and treatment recommendations.

## 📌 Project Overview

**AgroCare Smart** is an AI-based plant disease detection application developed to help identify plant diseases efficiently using image classification techniques.

The system uses a Convolutional Neural Network (CNN) built with PyTorch to analyze uploaded plant leaf images, classify potential diseases, and provide relevant information to support early disease identification.

The application integrates a Flask-based web interface with a trained deep learning model to make disease detection accessible through image uploads.

## 🎯 Key Features

- **Image-Based Disease Detection:** Identifies plant diseases using uploaded leaf images.
- **Deep Learning Classification:** Uses a CNN model implemented with PyTorch.
- **Multiple Disease Categories:** Supports classification across multiple plant disease classes.
- **Disease Information:** Displays relevant details about detected diseases.
- **Treatment Recommendations:** Provides supplementary information and suggested remedies.
- **Web-Based Application:** Simple interface built using Flask.
- **Model Integration:** Connects the trained model with the application backend for real-time prediction.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Deep Learning | PyTorch |
| Model Architecture | Convolutional Neural Network (CNN) |
| Computer Vision | Image Processing |
| Backend | Flask |
| Frontend | HTML, CSS |
| Dataset | PlantVillage |
| Development Tools | Jupyter Notebook, VS Code, Git, GitHub |

## 📂 Dataset

The project uses the **PlantVillage Dataset**, containing approximately 61,486 plant leaf images covering different plant species and disease categories.

The dataset is used for training, validation, and evaluation of the deep learning model.

Dataset source: [PlantVillage Dataset](https://www.kaggle.com/datasets/emmarex/plantdisease)

## 🧠 Model Development

The disease classification model follows a deep learning workflow:

1. **Data Collection:** Obtained plant leaf images from the PlantVillage dataset.
2. **Data Preprocessing:** Prepared images for model training through resizing and preprocessing.
3. **Model Development:** Designed a CNN architecture using PyTorch.
4. **Model Training:** Trained the model on labeled plant disease images.
5. **Model Evaluation:** Evaluated model performance using validation and testing data.
6. **Model Integration:** Integrated the trained model into a Flask application.
7. **Prediction:** Processed uploaded leaf images and generated disease classifications.

## ⚙️ Project Architecture

```text
User
  |
  v
Upload Plant Leaf Image
  |
  v
Flask Web Application
  |
  v
Image Preprocessing
  |
  v
Trained CNN Model (PyTorch)
  |
  v
Disease Classification
  |
  v
Disease Information & Recommendations
  |
  v
Display Results
```

## 📁 Project Structure

```text
AgroCare-Smart/
│
├── Flask Deployed App/
│   ├── app.py
│   ├── routes/
│   ├── templates/
│   └── static/
│
├── CNN.py
├── plant_disease_model_1_latest.pt
├── disease_info.csv
├── supplement_info.csv
│
├── notebooks/
│   └── model_training.ipynb
│
├── requirements.txt
└── README.md
```

*Note: Adjust the folder names and file locations to match the actual repository structure.*

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/AgroCare-Smart.git
```

### 2. Navigate to the Project Directory

```bash
cd AgroCare-Smart
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

Activate the environment:

**Windows**
```bash
venv\Scripts\activate
```

**Linux / macOS**
```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the Application

Navigate to the Flask application directory and run:

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000/
```

## 🔬 Research Publication

This project was also presented through a published research paper:

**Title:** AI-Based Plant Disease Detection System

- Journal: International Research Journal of Modernization in Engineering Technology and Science (IRJMETS)
- Volume: 08
- Issue: 04
- Publication: April 2026
- Paper ID: IRJMETS80400387347

## 👥 Project Contributors

- Jagruti Anil Patil


## 🔮 Future Enhancements

- Expand disease detection across additional plant species.
- Improve model generalization using diverse real-world leaf images.
- Add multilingual support for farmers.
- Develop a mobile-friendly application.
- Enhance prediction reliability and treatment recommendations.

## 📜 License

This project is developed for academic and research purposes. Please check the dataset licensing terms before redistribution.

---

⭐ If you find this project interesting, consider giving this repository a star!

**Developed as an AI and Deep Learning-based solution for plant disease identification.**
