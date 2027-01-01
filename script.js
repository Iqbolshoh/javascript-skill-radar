// Every skill is defined once in index.html: the label and the
// data-target of its counter. The radar chart, the bar widths and the
// counters are all built from those values, so they never drift apart.
const skills = [...document.querySelectorAll(".skill")].map(skill => ({
    label: skill.querySelector(".skill-info span").textContent.trim(),
    value: Number(skill.querySelector(".counter").dataset.target) || 0,
    counter: skill.querySelector(".counter"),
    fill: skill.querySelector(".fill")
}));

const canvas = document.getElementById("skillRadar");

// Chart.js comes from a CDN; if it fails to load, keep the bars working.
if (typeof Chart !== "undefined" && canvas) {
    new Chart(canvas, {
        type: "radar",

        data: {
            labels: skills.map(skill => skill.label),

            datasets: [
                {
                    label: "Skill Level",
                    data: skills.map(skill => skill.value),

                    backgroundColor: "rgba(59,130,246,.25)",
                    borderColor: "#3b82f6",
                    borderWidth: 3,

                    pointRadius: 5,
                    pointBackgroundColor: "#fff"
                }
            ]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    labels: {
                        color: "#fff"
                    }
                }
            },

            scales: {
                r: {
                    min: 0,
                    max: 100,

                    ticks: {
                        display: false
                    },

                    grid: {
                        color: "#334155"
                    },

                    angleLines: {
                        color: "#334155"
                    },

                    pointLabels: {
                        color: "#fff",
                        font: {
                            size: 14
                        }
                    }
                }
            }
        }
    });
} else if (canvas) {
    canvas.closest(".left").style.display = "none";
}

// Bars and counters share one time-based animation, so the number next to
// a bar always matches its width, whatever the screen's refresh rate.
const DURATION = 2000;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const render = progress => {
    skills.forEach(skill => {
        skill.counter.textContent = Math.round(skill.value * progress) + "%";
        skill.fill.style.width = skill.value * progress + "%";
    });
};

if (reduceMotion) {
    render(1);
} else {
    const start = performance.now();

    const step = now => {
        const t = Math.min(Math.max(now - start, 0) / DURATION, 1);

        render(1 - Math.pow(1 - t, 3));

        if (t < 1) {
            requestAnimationFrame(step);
        }
    };

    requestAnimationFrame(step);
}
