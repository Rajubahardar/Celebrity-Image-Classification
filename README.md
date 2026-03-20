# 🏆 Sports Person Classifier

A machine learning-powered web application that classifies images of famous sports personalities using computer vision and wavelet transforms.

![Project Banner](https://img.shields.io/badge/Machine%20Learning-Computer%20Vision-blue)
![Flask](https://img.shields.io/badge/Flask-2.0.1-green)
![OpenCV](https://img.shields.io/badge/OpenCV-4.5.3-red)
![Python](https://img.shields.io/badge/Python-3.8+-yellow)

## 🌟 Features

- **Image Classification**: Accurately identifies sports celebrities from uploaded images
- **Web Interface**: User-friendly drag-and-drop interface built with Bootstrap
- **REST API**: Backend API for easy integration
- **Wavelet Transform**: Advanced image processing for better classification accuracy
- **Real-time Results**: Instant classification with probability scores

## 🎯 Supported Celebrities

- 🏃 Lionel Messi
- 🎾 Maria Sharapova
- 🏓 Roger Federer
- 🎾 Serena Williams
- 🏏 Virat Kohli

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rajubahardar/Celebrity-Image-Classification.git
   cd "sports Person Classifier"
   ```

2. **Install dependencies**
   ```bash
   pip install flask opencv-python numpy scikit-learn joblib
   ```

3. **Run the server**
   ```bash
   python server/server.py
   ```

4. **Open the application**
   - Open your browser and navigate to `http://localhost:5000`
   - Or open `UI/app.html` directly in your browser

## 📖 Usage

1. **Upload an Image**: Drag and drop or click to select an image of a sports celebrity
2. **Get Results**: The app will display the predicted celebrity with confidence scores
3. **API Usage**: Send POST requests to `/classify_image` with `image_data` form field

### API Example

```python
import requests

url = 'http://localhost:5000/classify_image'
files = {'image_data': open('image.jpg', 'rb')}
response = requests.post(url, files=files)
print(response.json())
```

## 🏗️ Project Structure

```
sports Person Classifier/
├── model/
│   ├── sports_person_classifier_model.ipynb  # Training notebook
│   ├── class_dictionary.json                  # Class mappings
│   └── requirements.txt.txt                   # Dependencies (update to .txt)
├── dataset/                                   # Training data (ignored by git)
├── server/
│   ├── server.py                              # Flask API server
│   ├── util.py                                # Classification utilities
│   ├── wavelet.py                             # Wavelet transform functions
│   └── artifacts/                             # Model artifacts
├── UI/
│   ├── app.html                               # Main web interface
│   ├── app.css                                # Styling
│   ├── app.js                                 # Frontend logic
│   └── images/                                # Celebrity images
├── .gitignore                                 # Git ignore rules
└── README.md                                  # This file
```

## 🧠 How It Works

1. **Image Preprocessing**: Detects faces and crops images containing two eyes
2. **Feature Extraction**: Applies wavelet transform to extract texture features
3. **Classification**: Uses a trained SVM model to predict the celebrity
4. **Probability Scores**: Returns confidence levels for all classes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Flask, OpenCV, and scikit-learn
- Inspired by computer vision applications in sports analytics
- Thanks to the open-source community for amazing libraries

---

**Made with ❤️ for sports fans and ML enthusiasts**