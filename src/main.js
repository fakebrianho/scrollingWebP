// 🔢 Total number of frames you exported
// TODO: change this to your actual frame count
const frameCount = 200 // e.g. 192, 240, etc.

// 🧾 Build path like: frames/frame_0001.webp
const getFrameSrc = (index) =>
	`frames/frame_${String(index).padStart(4, '0')}.webp`

const canvas = document.getElementById('sequence')
const context = canvas.getContext('2d')

const images = []
let loadedImages = 0
let currentFrameIndex = 1

// 📥 Preload all frames
function preloadImages() {
	for (let i = 1; i <= frameCount; i++) {
		const img = new Image()
		img.src = getFrameSrc(i)
		img.onload = () => {
			loadedImages++
			// When the first image loads, set canvas size & draw it
			if (i === 1) {
				canvas.width = img.width
				canvas.height = img.height
				drawFrame(1)
			}
		}
		images[i] = img
	}
}

function drawFrame(index) {
	const img = images[index]
	if (!img || !img.complete) return
	currentFrameIndex = index
	context.clearRect(0, 0, canvas.width, canvas.height)
	context.drawImage(img, 0, 0, canvas.width, canvas.height)
}

function getScrollFraction() {
	const scrollTop =
		document.documentElement.scrollTop || document.body.scrollTop
	const maxScroll =
		(document.documentElement.scrollHeight || document.body.scrollHeight) -
		window.innerHeight
	if (maxScroll <= 0) return 0
	return scrollTop / maxScroll
}

// 🎞️ Tie scroll → frame index
function onScroll() {
	const scrollFraction = getScrollFraction()
	const frameIndex = Math.min(
		frameCount,
		Math.max(1, Math.floor(scrollFraction * (frameCount - 1)) + 1)
	)

	if (frameIndex === currentFrameIndex) return

	requestAnimationFrame(() => {
		drawFrame(frameIndex)
	})
}

// 🚀 Init
preloadImages()
window.addEventListener('scroll', onScroll)
