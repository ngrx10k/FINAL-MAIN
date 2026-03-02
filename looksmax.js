document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('file-input');
    const uploadBtn = document.getElementById('upload-btn');
    const dropZone = document.getElementById('drop-zone');
    const uploadSection = document.getElementById('upload-container');
    const scanSection = document.getElementById('scan-container');
    const resultsSection = document.getElementById('results-container');
    const imagePreview = document.getElementById('image-preview');
    const progressBar = document.getElementById('progress-bar');
    const statusText = document.getElementById('status-text');
    const resetBtn = document.getElementById('reset-btn');

    // Handle button click
    uploadBtn.addEventListener('click', () => fileInput.click());

    // Handle file selection
    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
            startAnalysis(e.target.files[0]);
        }
    });

    // Handle drag and drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = '#0366d6';
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = '#30363d';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            startAnalysis(e.dataTransfer.files[0]);
        }
    });

    function startAnalysis(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            uploadSection.classList.add('hidden');
            scanSection.classList.remove('hidden');
            simulateAnalysis();
        };
        reader.readAsDataURL(file);
    }

    function simulateAnalysis() {
        let progress = 0;
        const steps = [
            "Detecting facial landmarks...",
            "Analyzing facial symmetry...",
            "Measuring jawline definition...",
            "Evaluating skin texture...",
            "Calculating golden ratio...",
            "Generating personalized tips..."
        ];

        const interval = setInterval(() => {
            progress += 2;
            progressBar.style.width = `${progress}%`;

            const stepIndex = Math.floor((progress / 100) * steps.length);
            if (steps[stepIndex]) {
                statusText.textContent = steps[stepIndex];
            }

            if (progress >= 100) {
                clearInterval(interval);
                showResults();
            }
        }, 80);
    }

    function showResults() {
        scanSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');

        // Generate mock scores
        const scores = {
            total: Math.floor(Math.random() * (95 - 70) + 70),
            symmetry: Math.floor(Math.random() * (98 - 75) + 75),
            jawline: Math.floor(Math.random() * (98 - 65) + 65),
            skin: Math.floor(Math.random() * (95 - 60) + 60),
            eyes: Math.floor(Math.random() * (98 - 70) + 70)
        };

        // Update UI
        document.getElementById('total-score').textContent = scores.total;
        document.getElementById('symmetry-score').textContent = `${scores.symmetry}%`;
        document.getElementById('jawline-score').textContent = `${scores.jawline}%`;
        document.getElementById('skin-score').textContent = `${scores.skin}%`;
        document.getElementById('eyes-score').textContent = `${scores.eyes}%`;

        // Generate advice
        const adviceList = document.getElementById('advice-list');
        adviceList.innerHTML = '';

        const recommendations = [
            "Focus on consistent skincare routine with Vitamin C",
            "Try facial exercises (mewing) for better jawline definition",
            "Maintain proper posture to enhance facial appearance",
            "Ensure 8 hours of sleep to reduce eye puffiness",
            "Stay hydrated to improve skin elasticity and glow",
            "Consider a hairstyle that complements your face shape"
        ];

        // Pick 3 random tips
        const shuffled = recommendations.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 3);

        selected.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            adviceList.appendChild(li);
        });
    }

    resetBtn.addEventListener('click', () => {
        resultsSection.classList.add('hidden');
        uploadSection.classList.remove('hidden');
        fileInput.value = '';
        progressBar.style.width = '0%';
    });
});
