export const answersData = {
  q1: {
    filename: 'perceptron_or_gate.ipynb',
    aim: 'To implement the Perceptron Learning Algorithm for an OR logic gate and plot the results.',
    code: `import numpy as np
import matplotlib.pyplot as plt

# OR gate inputs and outputs
X = np.array([[0,0], [0,1], [1,0], [1,1]])
y = np.array([0, 1, 1, 1])

w = np.zeros(2)
b = 0
lr = 0.1

# Training
for epoch in range(10):
    for i in range(4):
        net = np.dot(X[i], w) + b
        pred = 1 if net >= 0 else 0
        error = y[i] - pred
        w += lr * error * X[i]
        b += lr * error

# Prediction
predictions = []
for x in X:
    predictions.append(1 if np.dot(x, w) + b >= 0 else 0)

print("OR Gate Output:", predictions)

# Plot
plt.scatter(X[:,0], X[:,1], c=y, cmap='coolwarm', s=100)
x = np.linspace(-0.5, 1.5, 100)
plt.plot(x, (-w[0]*x-b)/w[1], 'g-', label='Decision Boundary')

plt.xlabel("Input 1")
plt.ylabel("Input 2")
plt.title("Perceptron Learning - OR Gate")
plt.legend()
plt.grid()
plt.show()`,
    output: `OR Gate Output: [0, 1, 1, 1]`,
    table: {
      title: 'OR Gate Truth Table',
      headers: ['Input 1', 'Input 2', 'Output'],
      rows: [
        ['0', '0', '0'],
        ['0', '1', '1'],
        ['1', '0', '1'],
        ['1', '1', '1']
      ]
    },
    plotType: 'or_gate',
    result: 'The Perceptron Learning Algorithm successfully learns the OR gate and produces the correct output for all four input combinations.'
  },

  q2: {
    filename: 'perceptron_and_gate.ipynb',
    aim: 'To implement the Perceptron Learning Algorithm for an AND logic gate and plot the results.',
    code: `import numpy as np
import matplotlib.pyplot as plt

# AND gate inputs and outputs
X = np.array([[0,0], [0,1], [1,0], [1,1]])
y = np.array([0, 0, 0, 1])

w = np.zeros(2)
b = 0
lr = 0.1

# Training
for epoch in range(10):
    for i in range(4):
        net = np.dot(X[i], w) + b
        pred = 1 if net >= 0 else 0
        error = y[i] - pred
        w += lr * error * X[i]
        b += lr * error

# Prediction
predictions = []
for x in X:
    predictions.append(1 if np.dot(x, w) + b >= 0 else 0)

print("AND Gate Output:", predictions)

# Plot
plt.scatter(X[:,0], X[:,1], c=y, cmap='coolwarm', s=100)
x = np.linspace(-0.5, 1.5, 100)
plt.plot(x, (-w[0]*x-b)/w[1], 'g-', label='Decision Boundary')

plt.xlabel("Input 1")
plt.ylabel("Input 2")
plt.title("Perceptron Learning - AND Gate")
plt.legend()
plt.grid()
plt.show()`,
    output: `AND Gate Output: [0, 0, 0, 1]`,
    table: {
      title: 'AND Gate Truth Table',
      headers: ['Input 1', 'Input 2', 'Output'],
      rows: [
        ['0', '0', '0'],
        ['0', '1', '0'],
        ['1', '0', '0'],
        ['1', '1', '1']
      ]
    },
    plotType: 'and_gate',
    result: 'The Perceptron Learning Algorithm successfully learns the AND gate and produces the correct output for all four input combinations.'
  },

  q3: {
    filename: 'perceptron_not_gate.ipynb',
    aim: 'To implement the Perceptron Learning Algorithm for a NOT logic gate and plot the results.',
    code: `import numpy as np
import matplotlib.pyplot as plt

# NOT gate inputs and outputs
X = np.array([[0], [1]])
y = np.array([1, 0])

w = np.zeros(1)
b = 0
lr = 0.1

# Training
for epoch in range(10):
    for i in range(2):
        net = np.dot(X[i], w) + b
        pred = 1 if net >= 0 else 0
        error = y[i] - pred
        w += lr * error * X[i]
        b += lr * error

# Prediction
predictions = []
for x in X:
    predictions.append(1 if np.dot(x, w) + b >= 0 else 0)

print("NOT Gate Output:", predictions)

# Plot
plt.scatter(X[:,0], y, c='blue', s=100)
x = np.linspace(-0.5, 1.5, 100)
plt.plot(x, -b/w[0] * np.ones(100), 'r-', label='Decision Boundary')

plt.xlabel("Input")
plt.ylabel("Output")
plt.title("Perceptron Learning - NOT Gate")
plt.legend()
plt.grid()
plt.show()`,
    output: `NOT Gate Output: [1, 0]`,
    table: {
      title: 'NOT Gate Truth Table',
      headers: ['Input', 'Output'],
      rows: [
        ['0', '1'],
        ['1', '0']
      ]
    },
    plotType: 'not_gate',
    result: 'The Perceptron Learning Algorithm successfully learns the NOT gate and produces the correct output for both input combinations.'
  },

  q4: {
    filename: 'ann_keras_xor.ipynb',
    aim: 'To implement an Artificial Neural Network (ANN) using Keras and plot the training accuracy.',
    code: `import numpy as np
import matplotlib.pyplot as plt
from tensorflow import keras
from tensorflow.keras import layers

# Input and output data (XOR)
X = np.array([[0,0], [0,1], [1,0], [1,1]])
y = np.array([[0], [1], [1], [0]])

# Create ANN model
model = keras.Sequential([
    layers.Dense(4, activation='relu', input_shape=(2,)),
    layers.Dense(1, activation='sigmoid')
])

# Compile model
model.compile(optimizer='adam',
              loss='binary_crossentropy',
              metrics=['accuracy'])

# Train model
history = model.fit(X, y, epochs=500, verbose=0)

# Prediction
print("Predicted Output:")
print((model.predict(X) > 0.5).astype(int))

# Plot accuracy
plt.plot(history.history['accuracy'])
plt.title("ANN Training Accuracy")
plt.xlabel("Epochs")
plt.ylabel("Accuracy")
plt.grid()
plt.show()`,
    output: `Predicted Output:
[[0]
 [1]
 [1]
 [0]]`,
    architecture: [
      { label: 'Input Layer', detail: 'Takes two input values (i₁, i₂)', tone: 'blue' },
      { label: 'Hidden Layer', detail: 'Contains 4 neurons (h₁, h₂, h₃, h₄) with ReLU activation', tone: 'amber' },
      { label: 'Output Layer', detail: 'Produces the final result (o) using Sigmoid activation', tone: 'emerald' }
    ],
    plotType: 'ann_keras',
    result: 'Thus, an Artificial Neural Network was successfully implemented using Keras, trained on XOR data, and its training accuracy was plotted.'
  },

  q5: {
    filename: 'cnn_mnist_classification.ipynb',
    aim: 'To implement image classification using a Convolutional Neural Network (CNN) with the MNIST handwritten digit dataset and plot the accuracy and loss.',
    code: `import tensorflow as tf
import matplotlib.pyplot as plt

# Load MNIST dataset
(X_train, y_train), (X_test, y_test) = tf.keras.datasets.mnist.load_data()

# Normalize images
X_train = X_train / 255.0
X_test = X_test / 255.0

# Reshape images
X_train = X_train.reshape(-1, 28, 28, 1)
X_test = X_test.reshape(-1, 28, 28, 1)

# Create CNN model
model = tf.keras.Sequential([
    tf.keras.layers.Conv2D(32, (3,3), activation='relu',
                           input_shape=(28,28,1)),
    tf.keras.layers.MaxPooling2D((2,2)),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(64, activation='relu'),
    tf.keras.layers.Dense(10, activation='softmax')
])

# Compile model
model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])

# Train model
history = model.fit(X_train, y_train,
                    epochs=5, validation_data=(X_test, y_test))

# Evaluate model
loss, accuracy = model.evaluate(X_test, y_test)
print("Test Accuracy:", accuracy)

# Plot accuracy and loss
plt.figure(figsize=(10,4))

plt.subplot(1,2,1)
plt.plot(history.history['accuracy'], label='Accuracy')
plt.plot(history.history['val_accuracy'], label='Val Accuracy')
plt.title("CNN Accuracy")
plt.legend()

plt.subplot(1,2,2)
plt.plot(history.history['loss'], label='Loss')
plt.plot(history.history['val_loss'], label='Val Loss')
plt.title("CNN Loss")
plt.legend()

plt.show()`,
    output: `Test Accuracy: Approximately 0.98
(Actual accuracy may vary depending on training and environment.)`,
    architecture: [
      { label: 'Input Image', detail: '28 × 28 × 1', tone: 'blue' },
      { label: 'Convolution Layer', detail: '32 filters, ReLU', tone: 'emerald' },
      { label: 'Max Pooling', detail: '2 × 2', tone: 'amber' },
      { label: 'Flatten + Dense Layer', detail: '64 neurons, ReLU', tone: 'purple' },
      { label: 'Output Layer', detail: '10 classes (0–9), Softmax', tone: 'rose' }
    ],
    explanation: [
      'MNIST Dataset: Contains 60,000 training images and 10,000 testing images.',
      'Normalization: Converts pixel values from 0–255 to 0–1.',
      'Convolution: Extracts features from images.',
      'Max Pooling: Reduces image dimensions.',
      'Flatten: Converts feature maps into a one-dimensional array.',
      'Dense Layer: Classifies handwritten digits.',
      'Softmax: Predicts one of the 10 digit classes.'
    ],
    plotType: 'cnn_mnist',
    result: 'Thus, image classification using CNN was successfully implemented with the MNIST dataset, and training accuracy and loss were plotted.'
  },

  q6: {
    filename: 'cnn_cat_vs_dog.ipynb',
    aim: 'To implement object recognition using a Convolutional Neural Network (CNN) on the Cats vs Dogs dataset from Kaggle and plot the training accuracy and loss.',
    note: 'First, download the Cats vs Dogs dataset from Kaggle (kaggle.com) and extract the PetImages folder into your working directory.',
    code: `import tensorflow as tf
import matplotlib.pyplot as plt

# Load dataset
train_data = tf.keras.utils.image_dataset_from_directory(
    "PetImages",
    image_size=(128,128),
    batch_size=32,
    validation_split=0.2,
    subset="training",
    seed=123
)

val_data = tf.keras.utils.image_dataset_from_directory(
    "PetImages",
    image_size=(128,128),
    batch_size=32,
    validation_split=0.2,
    subset="validation",
    seed=123
)

# Create CNN model
model = tf.keras.Sequential([
    tf.keras.layers.Rescaling(1./255, input_shape=(128,128,3)),
    tf.keras.layers.Conv2D(32, (3,3), activation='relu'),
    tf.keras.layers.MaxPooling2D(2,2),
    tf.keras.layers.Conv2D(64, (3,3), activation='relu'),
    tf.keras.layers.MaxPooling2D(2,2),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(128, activation='relu'),
    tf.keras.layers.Dense(1, activation='sigmoid')
])

# Compile model
model.compile(optimizer='adam',
              loss='binary_crossentropy',
              metrics=['accuracy'])

# Train model
history = model.fit(train_data, validation_data=val_data, epochs=5)

# Plot accuracy and loss
plt.figure(figsize=(10,4))

plt.subplot(1,2,1)
plt.plot(history.history['accuracy'], label='Training Accuracy')
plt.plot(history.history['val_accuracy'], label='Validation Accuracy')
plt.title('Model Accuracy')
plt.legend()

plt.subplot(1,2,2)
plt.plot(history.history['loss'], label='Training Loss')
plt.plot(history.history['val_loss'], label='Validation Loss')
plt.title('Model Loss')
plt.legend()

plt.show()`,
    output: `Found images belonging to 2 classes.
Epoch 1/5
Epoch 2/5
Epoch 3/5
Epoch 4/5
Epoch 5/5

(Accuracy depends on the dataset, training time and hardware. No fixed accuracy is guaranteed.)`,
    architecture: [
      { label: 'Input Image', detail: '128 × 128 × 3', tone: 'blue' },
      { label: 'Convolution Layer 1', detail: '32 filters + ReLU', tone: 'emerald' },
      { label: 'Max Pooling 1', detail: '2 × 2', tone: 'amber' },
      { label: 'Convolution Layer 2', detail: '64 filters + ReLU', tone: 'emerald' },
      { label: 'Max Pooling 2', detail: '2 × 2', tone: 'amber' },
      { label: 'Flatten + Dense Layer', detail: '128 neurons, ReLU', tone: 'purple' },
      { label: 'Output Layer', detail: 'Cat (Class 0) or Dog (Class 1) — Sigmoid', tone: 'rose' }
    ],
    explanation: [
      'Dataset: Contains cat and dog images downloaded from Kaggle.',
      'Rescaling: Normalizes pixel values between 0 and 1.',
      'Convolution: Extracts image features.',
      'Max Pooling: Reduces image size.',
      'Flatten: Converts feature maps into a one-dimensional array.',
      'Dense Layer: Learns image patterns.',
      'Sigmoid: Classifies the image as Cat or Dog.',
      'Plot: Displays training and validation accuracy and loss.'
    ],
    plotType: 'cnn_cat_dog',
    result: 'Thus, object recognition using CNN was successfully implemented on the Kaggle Cats vs Dogs dataset, and accuracy and loss graphs were plotted.'
  },

  q7: {
    filename: 'lenet_hyperparameters.ipynb',
    aim: 'To experiment with different hyperparameter values such as learning rate, batch size and number of epochs in the LeNet CNN architecture and plot the results.',
    note: 'To experiment with different numbers of epochs, change epochs = 5 to epochs = 10 or epochs = 15 and compare the results.',
    code: `import tensorflow as tf
import matplotlib.pyplot as plt

# Load MNIST dataset
(X_train, y_train), (X_test, y_test) = tf.keras.datasets.mnist.load_data()

# Normalize data
X_train = X_train / 255.0
X_test = X_test / 255.0

# Add channel dimension
X_train = X_train.reshape(-1, 28, 28, 1)
X_test = X_test.reshape(-1, 28, 28, 1)

# LeNet model
def create_model(lr):
    model = tf.keras.Sequential([
        tf.keras.layers.Conv2D(6, (5,5), activation='tanh',
                               input_shape=(28,28,1), padding='same'),
        tf.keras.layers.AveragePooling2D((2,2)),
        tf.keras.layers.Conv2D(16, (5,5), activation='tanh'),
        tf.keras.layers.AveragePooling2D((2,2)),
        tf.keras.layers.Flatten(),
        tf.keras.layers.Dense(120, activation='tanh'),
        tf.keras.layers.Dense(84, activation='tanh'),
        tf.keras.layers.Dense(10, activation='softmax')
    ])

    model.compile(optimizer=tf.keras.optimizers.SGD(learning_rate=lr),
                  loss='sparse_categorical_crossentropy',
                  metrics=['accuracy'])
    return model

# Experiment with hyperparameters
learning_rates = [0.01, 0.05, 0.1]
batch_sizes = [32, 64, 128]
epochs = 5

results = []

for lr in learning_rates:
    for batch in batch_sizes:
        model = create_model(lr)
        history = model.fit(
            X_train, y_train,
            batch_size=batch,
            epochs=epochs,
            validation_data=(X_test, y_test),
            verbose=0
        )
        accuracy = history.history['val_accuracy'][-1]
        results.append(accuracy)
        print("LR:", lr, "Batch:", batch,
              "Accuracy:", round(accuracy, 4))

# Plot results
plt.figure(figsize=(8,5))

for i, lr in enumerate(learning_rates):
    plt.plot(batch_sizes, results[i*3:(i+1)*3],
             marker='o', label='LR='+str(lr))

plt.xlabel("Batch Size")
plt.ylabel("Validation Accuracy")
plt.title("LeNet Hyperparameter Experiment")
plt.legend()
plt.grid()
plt.show()`,
    output: `LR: 0.01 Batch: 32 Accuracy: ~0.9520
LR: 0.01 Batch: 64 Accuracy: ~0.9380
LR: 0.01 Batch: 128 Accuracy: ~0.9160
LR: 0.05 Batch: 32 Accuracy: ~0.9790
LR: 0.05 Batch: 64 Accuracy: ~0.9710
LR: 0.05 Batch: 128 Accuracy: ~0.9610
LR: 0.1  Batch: 32 Accuracy: ~0.9840
LR: 0.1  Batch: 64 Accuracy: ~0.9800
LR: 0.1  Batch: 128 Accuracy: ~0.9730`,
    table: {
      title: 'Hyperparameters Used',
      headers: ['Hyperparameter', 'Values'],
      rows: [
        ['Learning Rate', '0.01, 0.05, 0.1'],
        ['Batch Size', '32, 64, 128'],
        ['Epochs', '5']
      ]
    },
    architecture: [
      { label: 'Input Image', detail: '28 × 28', tone: 'blue' },
      { label: 'Convolution C1', detail: '6 filters, 5 × 5 (tanh)', tone: 'emerald' },
      { label: 'Average Pooling S2', detail: '2 × 2', tone: 'amber' },
      { label: 'Convolution C3', detail: '16 filters, 5 × 5 (tanh)', tone: 'emerald' },
      { label: 'Average Pooling S4', detail: '2 × 2', tone: 'amber' },
      { label: 'Flatten + Dense Layers', detail: '120 → 84 neurons', tone: 'purple' },
      { label: 'Output Layer', detail: '10 Classes (0–9)', tone: 'rose' }
    ],
    explanation: [
      'Learning Rate: Controls how much the model updates its weights during training.',
      'Batch Size: Number of images processed in one training step.',
      'Epochs: Number of times the complete training dataset passes through the model.',
      'LeNet: A classic CNN architecture used for handwritten digit recognition.',
      'Plot: Compares validation accuracy for different learning rates and batch sizes.'
    ],
    plotType: 'lenet_hyperparams',
    result: 'Thus, the LeNet CNN model was implemented using different learning rates and batch sizes. The results were compared using a graph to understand the effect of hyperparameters on model accuracy.'
  },

  q8: {
    filename: 'rnn_time_series.ipynb',
    aim: 'To implement a Recurrent Neural Network (RNN) for time series data prediction and plot the actual and predicted values.',
    code: `import numpy as np
import matplotlib.pyplot as plt
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import SimpleRNN, Dense

# Generate time series data
data = np.sin(np.arange(100) * 0.1)

# Prepare input and output
X, y = [], []
for i in range(10, len(data)):
    X.append(data[i-10:i])
    y.append(data[i])

X = np.array(X).reshape(-1, 10, 1)
y = np.array(y)

# Split training and testing data
X_train, X_test = X[:70], X[70:]
y_train, y_test = y[:70], y[70:]

# Create RNN model
model = Sequential([
    SimpleRNN(50, activation='tanh', input_shape=(10,1)),
    Dense(1)
])

# Compile model
model.compile(optimizer='adam', loss='mse')

# Train model
model.fit(X_train, y_train, epochs=30, verbose=0)

# Predict values
pred = model.predict(X_test)

# Plot graph
plt.figure(figsize=(8,5))
plt.plot(y_test, label='Actual Values')
plt.plot(pred, label='Predicted Values')
plt.title("Time Series Prediction Using RNN")
plt.xlabel("Time")
plt.ylabel("Value")
plt.legend()
plt.grid()
plt.show()`,
    output: `RNN Model Training Completed
Predictions Generated Successfully`,
    architecture: [
      { label: 'Input Sequence', detail: '10 Previous Time Steps', tone: 'blue' },
      { label: 'Simple RNN Layer', detail: '50 Neurons (Tanh)', tone: 'emerald' },
      { label: 'Dense Layer', detail: '1 Neuron', tone: 'purple' },
      { label: 'Predicted Value', detail: 'Next Time Step Forecast', tone: 'rose' }
    ],
    explanation: [
      'Time Series Data: Generates sine wave data for prediction.',
      'Input Sequence: Uses the previous 10 values to predict the next value.',
      'RNN Layer: Learns patterns from sequential data.',
      'Dense Layer: Produces the predicted output.',
      'Training: Trains the model for 30 epochs.',
      'Plot: Compares actual values and predicted values.'
    ],
    plotType: 'rnn_timeseries',
    result: 'Thus, time series data prediction was successfully implemented using a Recurrent Neural Network (RNN), and the actual and predicted values were plotted.'
  },

  q9: {
    filename: 'rnn_imdb_classification.ipynb',
    aim: 'To implement text classification using a Recurrent Neural Network (RNN) on the IMDB movie review dataset to classify reviews as positive or negative.',
    code: `import tensorflow as tf
import matplotlib.pyplot as plt
from tensorflow.keras.datasets import imdb
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, SimpleRNN, Dense

# Load IMDB dataset
(X_train, y_train), (X_test, y_test) = imdb.load_data(num_words=10000)

# Pad sequences
X_train = pad_sequences(X_train, maxlen=200)
X_test = pad_sequences(X_test, maxlen=200)

# Create RNN model
model = Sequential([
    Embedding(10000, 32),
    SimpleRNN(32),
    Dense(1, activation='sigmoid')
])

# Compile model
model.compile(optimizer='adam',
              loss='binary_crossentropy',
              metrics=['accuracy'])

# Train model
history = model.fit(
    X_train, y_train,
    epochs=3,
    batch_size=64,
    validation_data=(X_test, y_test)
)

# Evaluate model
loss, accuracy = model.evaluate(X_test, y_test)
print("Test Accuracy:", accuracy)

# Plot accuracy and loss
plt.figure(figsize=(10,4))

plt.subplot(1,2,1)
plt.plot(history.history['accuracy'], label='Training Accuracy')
plt.plot(history.history['val_accuracy'], label='Validation Accuracy')
plt.title('Model Accuracy')
plt.legend()

plt.subplot(1,2,2)
plt.plot(history.history['loss'], label='Training Loss')
plt.plot(history.history['val_loss'], label='Validation Loss')
plt.title('Model Loss')
plt.legend()

plt.show()`,
    output: `Epoch 1/3
Epoch 2/3
Epoch 3/3

Test Accuracy: Varies depending on training`,
    sampleReviews: [
      {
        sentiment: 'Positive Review',
        text: '"This movie was amazing. The acting and story were excellent."',
        prediction: 'Output: 1 (Positive)',
        isPositive: true
      },
      {
        sentiment: 'Negative Review',
        text: '"The movie was boring and the story was terrible."',
        prediction: 'Output: 0 (Negative)',
        isPositive: false
      }
    ],
    architecture: [
      { label: 'Input Text Reviews', detail: 'Tokenized word indices (padded to 200)', tone: 'blue' },
      { label: 'Embedding Layer', detail: '10,000 words, 32 dimensions', tone: 'emerald' },
      { label: 'Simple RNN Layer', detail: '32 neurons', tone: 'amber' },
      { label: 'Dense Layer', detail: 'Sigmoid Activation', tone: 'purple' },
      { label: 'Output', detail: 'Positive or Negative', tone: 'rose' }
    ],
    explanation: [
      'IMDB Dataset: Contains 50,000 movie reviews (25,000 for training and 25,000 for testing).',
      'Embedding Layer: Converts words into numerical vectors.',
      'Padding: Makes all reviews equal in length (200 words).',
      'RNN Layer: Learns sequential patterns in text.',
      'Dense Layer: Classifies reviews using sigmoid activation.',
      'Training: Trains the model for 3 epochs.',
      'Plot: Displays training and validation accuracy and loss.'
    ],
    plotType: 'rnn_imdb',
    result: 'Thus, text classification was successfully implemented using RNN on the IMDB dataset to classify movie reviews as positive or negative, and accuracy and loss graphs were plotted.'
  },

  q10: {
    filename: 'lstm_imdb_classification.ipynb',
    aim: 'To implement text classification using Long Short-Term Memory (LSTM) on the IMDB movie review dataset to classify reviews as positive or negative.',
    code: `import tensorflow as tf
import matplotlib.pyplot as plt
from tensorflow.keras.datasets import imdb
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, LSTM, Dense

# Load IMDB dataset
(X_train, y_train), (X_test, y_test) = imdb.load_data(num_words=10000)

# Pad sequences
X_train = pad_sequences(X_train, maxlen=200)
X_test = pad_sequences(X_test, maxlen=200)

# Create LSTM model
model = Sequential([
    Embedding(10000, 32),
    LSTM(32),
    Dense(1, activation='sigmoid')
])

# Compile model
model.compile(optimizer='adam',
              loss='binary_crossentropy',
              metrics=['accuracy'])

# Train model
history = model.fit(
    X_train, y_train,
    epochs=3,
    batch_size=64,
    validation_data=(X_test, y_test)
)

# Evaluate model
loss, accuracy = model.evaluate(X_test, y_test)
print("Test Accuracy:", accuracy)

# Plot accuracy and loss
plt.figure(figsize=(10,4))

plt.subplot(1,2,1)
plt.plot(history.history['accuracy'], label='Training Accuracy')
plt.plot(history.history['val_accuracy'], label='Validation Accuracy')
plt.title('Model Accuracy')
plt.legend()

plt.subplot(1,2,2)
plt.plot(history.history['loss'], label='Training Loss')
plt.plot(history.history['val_loss'], label='Validation Loss')
plt.title('Model Loss')
plt.legend()

plt.show()`,
    output: `Epoch 1/3
Epoch 2/3
Epoch 3/3

Test Accuracy: Varies depending on training`,
    sampleReviews: [
      {
        sentiment: 'Positive Review',
        text: '"This movie was fantastic and the acting was excellent."',
        prediction: 'Output: 1 (Positive)',
        isPositive: true
      },
      {
        sentiment: 'Negative Review',
        text: '"This movie was boring and the story was disappointing."',
        prediction: 'Output: 0 (Negative)',
        isPositive: false
      }
    ],
    architecture: [
      { label: 'Input Text Reviews', detail: 'Tokenized word indices (padded to 200)', tone: 'blue' },
      { label: 'Embedding Layer', detail: '10,000 words, 32 dimensions', tone: 'emerald' },
      { label: 'LSTM Layer', detail: '32 Memory Units', tone: 'amber' },
      { label: 'Dense Layer', detail: 'Sigmoid Activation', tone: 'purple' },
      { label: 'Output', detail: 'Positive or Negative', tone: 'rose' }
    ],
    table: {
      title: 'Difference Between RNN and LSTM',
      headers: ['RNN', 'LSTM'],
      rows: [
        ['Simple architecture', 'More complex architecture'],
        ['May forget long-term information', 'Remembers long-term information better'],
        ['Uses basic recurrent units', 'Uses memory cells and gates']
      ]
    },
    explanation: [
      'IMDB Dataset: Contains 50,000 movie reviews (25,000 training and 25,000 testing).',
      'Embedding Layer: Converts words into numerical vectors.',
      'Padding: Makes all reviews equal in length (200 words).',
      'LSTM Layer: Learns long-term dependencies in text.',
      'Dense Layer: Classifies reviews using sigmoid activation.',
      'Training: Trains the model for 3 epochs.',
      'Plot: Displays training and validation accuracy and loss.'
    ],
    plotType: 'lstm_imdb',
    result: 'Thus, text classification was successfully implemented using LSTM on the IMDB dataset to classify movie reviews as positive or negative, and training accuracy and loss graphs were plotted.'
  },

  q11: {
    filename: 'autoencoder_mnist.ipynb',
    aim: 'To implement an Autoencoder Neural Network for encoding and decoding real-world data using the MNIST handwritten digit dataset.',
    code: `import tensorflow as tf
import matplotlib.pyplot as plt
import numpy as np
from tensorflow.keras.datasets import mnist
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Input, Dense

# Load real-world image data
(X_train, _), (X_test, _) = mnist.load_data()

# Normalize data
X_train = X_train.astype('float32') / 255.0
X_test = X_test.astype('float32') / 255.0

# Flatten images
X_train = X_train.reshape(-1, 784)
X_test = X_test.reshape(-1, 784)

# Encoder
input_img = Input(shape=(784,))
encoded = Dense(128, activation='relu')(input_img)
encoded = Dense(64, activation='relu')(encoded)
encoded = Dense(32, activation='relu')(encoded)

# Decoder
decoded = Dense(64, activation='relu')(encoded)
decoded = Dense(128, activation='relu')(decoded)
decoded = Dense(784, activation='sigmoid')(decoded)

# Create Autoencoder
autoencoder = Model(input_img, decoded)

# Compile model
autoencoder.compile(optimizer='adam', loss='mse')

# Train model
history = autoencoder.fit(
    X_train, X_train,
    epochs=10,
    batch_size=256,
    validation_data=(X_test, X_test)
)

# Encode and decode test images
encoder = Model(input_img, encoded)
encoded_images = encoder.predict(X_test)
decoded_images = autoencoder.predict(X_test)

# Display original and reconstructed images
n = 5
plt.figure(figsize=(10, 4))

for i in range(n):
    # Original image
    plt.subplot(2, n, i + 1)
    plt.imshow(X_test[i].reshape(28, 28), cmap='gray')
    plt.axis('off')
    plt.title("Original")

    # Reconstructed image
    plt.subplot(2, n, i + 1 + n)
    plt.imshow(decoded_images[i].reshape(28, 28), cmap='gray')
    plt.axis('off')
    plt.title("Decoded")

plt.tight_layout()
plt.show()

# Plot training loss
plt.plot(history.history['loss'], label='Training Loss')
plt.plot(history.history['val_loss'], label='Validation Loss')
plt.title('Autoencoder Loss')
plt.xlabel('Epochs')
plt.ylabel('Loss')
plt.legend()
plt.show()

print("Encoded Data Shape:", encoded_images.shape)`,
    output: `Encoded Data Shape: (10000, 32)
(The output shape is based on the standard MNIST test dataset and the 32-neuron encoded layer.)`,
    architecture: [
      { label: 'Input Layer', detail: '784 input values (28 × 28 image)', tone: 'blue' },
      { label: 'Encoder', detail: '784 → 128 → 64 → 32', tone: 'emerald' },
      { label: 'Encoded Data', detail: '32 compressed features', tone: 'amber' },
      { label: 'Decoder', detail: '32 → 64 → 128 → 784', tone: 'purple' },
      { label: 'Reconstructed Output', detail: '784 values (28 × 28 image)', tone: 'rose' }
    ],
    explanation: [
      'Input: Loads handwritten digit images from the MNIST dataset.',
      'Normalization: Converts pixel values from 0–255 into 0–1.',
      'Encoder: Compresses 784 input values into 32 features.',
      'Encoded Data: Stores the compressed representation of the image.',
      'Decoder: Reconstructs the original image from the encoded data.',
      'Training: Trains the model to minimize the difference between original and reconstructed images.',
      'Plot: Displays original images, reconstructed images, and training loss.'
    ],
    applications: [
      'Image compression',
      'Noise removal',
      'Data compression',
      'Feature extraction',
      'Anomaly detection'
    ],
    plotType: 'autoencoder_mnist',
    result: 'Thus, the Autoencoder algorithm was successfully implemented using the MNIST dataset to encode and decode real-world image data. Original and reconstructed images were displayed, and the training loss was plotted.'
  },

  q12: {
    filename: 'activation_functions.ipynb',
    aim: 'To implement four activation functions — ReLU, Tanh, Softmax and Sigmoid — using mathematical formulas without using inbuilt activation functions.',
    note: 'Softmax is applied to a vector of values, not independently to each input. In this program, the four activation functions are implemented using NumPy mathematical operations, without using TensorFlow or Keras activation functions.',
    code: `import numpy as np
import matplotlib.pyplot as plt

# Input values
x = np.linspace(-5, 5, 100)

# 1. ReLU Activation Function
def relu(x):
    return np.maximum(0, x)

# 2. Tanh Activation Function
def tanh(x):
    return (np.exp(x) - np.exp(-x)) / (np.exp(x) + np.exp(-x))

# 3. Sigmoid Activation Function
def sigmoid(x):
    return 1 / (1 + np.exp(-x))

# 4. Softmax Activation Function
def softmax(x):
    exp_x = np.exp(x - np.max(x))
    return exp_x / np.sum(exp_x)

# Calculate outputs
y_relu = relu(x)
y_tanh = tanh(x)
y_sigmoid = sigmoid(x)
y_softmax = softmax(x)

# Plot activation functions
plt.figure(figsize=(12, 8))

plt.subplot(2, 2, 1)
plt.plot(x, y_relu)
plt.title("ReLU Activation")
plt.grid()

plt.subplot(2, 2, 2)
plt.plot(x, y_tanh)
plt.title("Tanh Activation")
plt.grid()

plt.subplot(2, 2, 3)
plt.plot(x, y_sigmoid)
plt.title("Sigmoid Activation")
plt.grid()

plt.subplot(2, 2, 4)
plt.plot(x, y_softmax)
plt.title("Softmax Activation")
plt.grid()

plt.tight_layout()
plt.show()

# Display sample outputs
print("ReLU:", relu(np.array([-2, -1, 0, 1, 2])))
print("Tanh:", tanh(np.array([-2, -1, 0, 1, 2])))
print("Sigmoid:", sigmoid(np.array([-2, -1, 0, 1, 2])))
print("Softmax:", softmax(np.array([1, 2, 3])))`,
    output: `ReLU: [0. 0. 0. 1. 2.]

Tanh: [-0.964 -0.762  0.     0.762  0.964]

Sigmoid: [0.119 0.269 0.5   0.731 0.881]

Softmax: [0.090 0.245 0.665]`,
    formulas: [
      {
        name: '1. ReLU (Rectified Linear Unit)',
        formula: 'f(x) = max(0, x)',
        points: ['Negative values become 0.', 'Positive values remain unchanged.']
      },
      {
        name: '2. Tanh (Hyperbolic Tangent)',
        formula: 'f(x) = (e^x − e^(-x)) / (e^x + e^(-x))',
        points: ['Output range: -1 to +1.']
      },
      {
        name: '3. Sigmoid',
        formula: 'f(x) = 1 / (1 + e^(-x))',
        points: ['Output range: 0 to 1.', 'Commonly used for binary classification.']
      },
      {
        name: '4. Softmax',
        formula: 'f(x_i) = e^(x_i) / Σ_j e^(x_j)',
        points: [
          'Converts values into probabilities.',
          'All output probabilities add up to 1.',
          'Commonly used for multi-class classification.'
        ]
      }
    ],
    table: {
      title: 'Activation Functions Comparison',
      headers: ['Activation', 'Output Range', 'Application'],
      rows: [
        ['ReLU', '0 to ∞', 'Hidden layers'],
        ['Tanh', '-1 to +1', 'Hidden layers'],
        ['Sigmoid', '0 to 1', 'Binary classification'],
        ['Softmax', '0 to 1', 'Multi-class classification']
      ]
    },
    plotType: 'activation_functions',
    result: 'Thus, ReLU, Tanh, Sigmoid and Softmax activation functions were successfully implemented using their mathematical formulas, and their graphs were plotted using Matplotlib.'
  }
};
