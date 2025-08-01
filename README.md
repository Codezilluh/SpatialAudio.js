# SpatialAudio.js

Simple interface for 2D spatial audio using the Web Audio API in JavaScript.

## Why 2D?

Because I needed a 2D audio manager for a project. This could be changed to a 3D audio manager by changing a couple lines of code, I might do that in the future.

## Install

Install with `npm i github:Codezilluh/SpatialAudio.js`

## Example

This is a very simple example and does not make use of every part of the interface. The source code is well-commented and pretty short, so it shouldn't be a problem to discover the other features. Maybe I will make a proper documentation at some point.

```ts
import { AudioManager, Sound } from "spatialaudio.js";

// creates a new manager using a minDist of 100 and a maxDist of 1000
let listener = new AudioManager(100, 1000);
let sound = new Sound("... some audio file url ...");

// user interaction is required prior to playing audio in most environments
window.addEventListener("mousedown", (event) => {
	// change the listener position to the center of the page
	listener.setPosition(window.innerWidth / 2, window.innerHeight / 2);

	// play the sound at a given position, returns an ActiveSound object
	let instance = listener.playSound(sound, {
		x: event.pageX,
		y: event.pageY
	});

	// the position of an active sound can be changed
	instance.setPosition({x: 30, y: 400});

	// ... maybe allow some time to pass ...

	// you can stop an active sound
	instance.stop();

	// you can loop a sound by setting the last argument to true
	let another = listener.playSound(sound, {...}, true);

	// you can overlap multiple of the same sound
	let same = listener.playSound(sound, {...});
});
```
