const canvas = document.getElementById("starfield");
    const ctx = canvas.getContext("2d");

    // Configuration
    const STAR_COUNT = 150; // Number of stars
    const STAR_SPEED = -0.5; // Base movement speed
    const stars = [];

    // Set canvas dimensions to fit the window size
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Star Class to handle individual star properties and actions
    class Star {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5; // Random size between 0.5px and 2.5px
        this.speedX = (Math.random() - 0.5) * STAR_SPEED; // Random slight left/right drift
        this.speedY = (Math.random() * STAR_SPEED) - 0.2; // Moves upward
        this.opacity = Math.random();
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Reset the star to the top if it goes off the bottom edge
        if (this.y < 0) {
          this.y = canvas.height;
          this.x = Math.random() * canvas.width;
        }
        // Wrap around horizontally if drifting off sides
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
      }

      draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize the stars array
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(new Star());
    }

    // Main animation loop
    function animate() {
      // Clear the canvas on every frame before redrawing
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw each star
      stars.forEach(star => {
        star.update();
        star.draw();
      });

      // Request next frame smoothly
      requestAnimationFrame(animate);
    }

    // Start the animation
    animate();
