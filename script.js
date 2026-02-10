// Queue simulation variables
let queue = [];
let front = -1;
let rear = -1;
const queueSize = 10;
let nextValue = 10;

// Slideshow variables
let currentSlide = 0;
const totalSlides = document.querySelectorAll(".slide").length;

// Initialize the queue visualization
function initQueueVisualization() {
  const queueContainer = document.getElementById("queueContainer");
  queueContainer.innerHTML = "";

  // Create queue boxes
  for (let i = 0; i < queueSize; i++) {
    const box = document.createElement("div");
    box.className = "queue-box empty";
    box.id = `queueBox${i}`;

    const index = document.createElement("div");
    index.className = "queue-index";
    index.textContent = `Index ${i}`;

    const value = document.createElement("div");
    value.className = "queue-value";
    value.textContent = "";

    const label = document.createElement("div");
    label.className = "queue-label";
    label.textContent = "";

    box.appendChild(index);
    box.appendChild(value);
    box.appendChild(label);
    queueContainer.appendChild(box);
  }

  updateQueueDisplay();
}

// Update the queue visualization
function updateQueueDisplay() {
  // Update pointer displays
  document.getElementById("frontValue").textContent = front;
  document.getElementById("rearValue").textContent = rear;

  // Update queue boxes
  for (let i = 0; i < queueSize; i++) {
    const box = document.getElementById(`queueBox${i}`);
    const valueElement = box.querySelector(".queue-value");
    const labelElement = box.querySelector(".queue-label");

    // Reset all boxes
    box.className = "queue-box";
    box.classList.add("empty");
    valueElement.textContent = "";
    labelElement.textContent = "";

    // If this index has a value
    if (i >= front && i <= rear && front !== -1) {
      box.classList.remove("empty");
      valueElement.textContent = queue[i];

      // Check if this is front or rear
      if (i === front && i === rear) {
        box.classList.add("front", "rear");
        labelElement.textContent = "Front & Rear";
      } else if (i === front) {
        box.classList.add("front");
        labelElement.textContent = "Front";
      } else if (i === rear) {
        box.classList.add("rear");
        labelElement.textContent = "Rear";
      }
    }
  }

  // Update status text
  let status = "";
  if (front === -1 && rear === -1) {
    status = `Queue is empty. Front = ${front}, Rear = ${rear}.`;
  } else if (front === rear) {
    status = `Queue has 1 element. Front = Rear = ${front}. Value = ${queue[front]}.`;
  } else {
    status = `Queue has ${rear - front + 1} elements. Front = ${front}, Rear = ${rear}.`;
  }

  document.getElementById("statusText").textContent = status;

  // Update button states
  document.getElementById("insertBtn").disabled = rear >= queueSize - 1;
  document.getElementById("removeBtn").disabled = front === -1;
}

// Initialize the queue
function initializeQueue() {
  front = -1;
  rear = -1;
  queue = [];
  nextValue = 10;

  // Clear all queue values visually
  for (let i = 0; i < queueSize; i++) {
    const box = document.getElementById(`queueBox${i}`);
    const valueElement = box.querySelector(".queue-value");
    valueElement.textContent = "";
  }

  updateQueueDisplay();
  document.getElementById("statusText").textContent =
    "Queue initialized. Front = -1, Rear = -1. Queue is empty and ready for operations.";
}

// Insert an element into the queue
function insertElement() {
  if (rear >= queueSize - 1) {
    document.getElementById("statusText").textContent =
      "Cannot insert: Queue is full!";
    return;
  }

  if (front === -1 && rear === -1) {
    // First element
    front = 0;
    rear = 0;
  } else {
    rear++;
  }

  queue[rear] = nextValue;
  nextValue += 10;

  updateQueueDisplay();
  document.getElementById("statusText").textContent =
    `Inserted ${queue[rear]} at position ${rear}. Queue now has ${rear - front + 1} elements.`;
}

// Remove an element from the queue
function removeElement() {
  if (front === -1 && rear === -1) {
    document.getElementById("statusText").textContent =
      "Cannot remove: Queue is empty!";
    return;
  }

  const removedValue = queue[front];

  if (front === rear) {
    // Last element
    front = -1;
    rear = -1;
  } else {
    front++;
  }

  updateQueueDisplay();
  document.getElementById("statusText").textContent =
    `Removed ${removedValue} from front. Queue now has ${rear - front + 1} elements.`;
}

// Simulate garbage values
function simulateGarbage() {
  // Set random garbage values
  front = Math.floor(Math.random() * 10) - 2; // -2 to 8
  rear = Math.floor(Math.random() * 10) - 2; // -2 to 8

  // Fill queue with random values
  for (let i = 0; i < queueSize; i++) {
    queue[i] = Math.floor(Math.random() * 100);
  }

  updateQueueDisplay();
  document.getElementById("statusText").innerHTML =
    `<span class="garbage-value">GARBAGE VALUES DETECTED!</span> Front = ${front}, Rear = ${rear}. ` +
    `Queue operations will fail! Click "Initialize Queue" to fix.`;
}

// Slideshow functions
function changeSlide(direction) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".indicator-dot");

  // Hide current slide
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  // Calculate new slide index
  currentSlide += direction;

  // Wrap around if needed
  if (currentSlide < 0) currentSlide = totalSlides - 1;
  if (currentSlide >= totalSlides) currentSlide = 0;

  // Show new slide
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");

  // Update button states
  document.getElementById("prevBtn").disabled = false;
  document.getElementById("nextBtn").disabled = false;
}

function goToSlide(slideIndex) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".indicator-dot");

  // Hide current slide
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  // Show selected slide
  currentSlide = slideIndex;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

// Initialize everything when page loads
window.onload = function () {
  initQueueVisualization();
  initializeQueue();
};
