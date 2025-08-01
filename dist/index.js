var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export class Sound {
    /**
     * Loads a sound from a url for use by an AudioManager
     * @param url The url of the sound
     */
    constructor(url) {
        this.url = url;
        this.load();
    }
    /**
     * Loads the sound
     */
    load() {
        return __awaiter(this, void 0, void 0, function* () {
            const ctx = new AudioContext();
            const response = yield fetch(this.url);
            const buffer = yield response.arrayBuffer();
            this.buffer = yield ctx.decodeAudioData(buffer);
        });
    }
}
export class ActiveSound {
    /**
     * Interface for managing a Sound that is currently playing
     * @param source the audio source
     * @param panner the audio panner
     */
    constructor(source, panner) {
        /**
         * Whether or not the sound is still playing
         */
        this.isOver = false;
        this.source = source;
        this.panner = panner;
        this.source.onended = () => {
            this.isOver = true;
        };
    }
    /**
     * Stop the ActiveSound from playing
     */
    stop() {
        this.source.stop();
    }
    /**
     * Start the ActiveSound
     */
    start() {
        this.isOver = false;
        this.source.start();
    }
    /**
     * Sets a new position for this sound
     * @param pos the new position
     */
    setPosition({ x, y }) {
        let context = this.panner.context;
        this.panner.positionX.value = x;
        this.panner.positionY.value = y;
    }
}
export class AudioManager {
    /**
     * Interface for playing and managing spatial audio
     * @param minDist the distance at which volume is 100%
     * @param maxDist the furthest distance that can be heard
     */
    constructor(minDist, maxDist) {
        this.ctx = new AudioContext();
        this.setDistances(minDist, maxDist);
    }
    /**
     * Update the scaling of the listener
     * @param minDist the distance at which volume is 100%
     * @param maxDist the furthest distance that can be heard
     */
    setDistances(minDist, maxDist) {
        this.minDist = minDist;
        this.maxDist = maxDist;
    }
    /**
     * Updates the current position of the audio listener
     * @param pos the position of the listener
     */
    setPosition({ x, y }) {
        let listener = this.ctx.listener;
        if (listener.positionX) {
            // the modern way of setting position
            listener.positionX.value = x;
            listener.positionY.value = y;
        }
        else {
            // the deprecated way (for firefox support)
            listener.setPosition(x, y, 0);
        }
    }
    /**
     * Updates the orientation of the listener, useful for if your 2D camera rotates
     * @param forward the forward vector
     * @param up the upward vector
     */
    setOrientation(forward, up) {
        let listener = this.ctx.listener;
        if (listener.forwardX) {
            // the modern way of setting orientation
            listener.forwardX.value = forward.x;
            listener.forwardY.value = forward.y;
            listener.upX.value = up.x;
            listener.upY.value = up.y;
        }
        else {
            // the deprecated way (for firefox support)
            listener.setOrientation(forward.x, forward.y, 0, up.x, up.y, 0);
        }
    }
    /**
     * Plays a sound at a given location and allows the sounds position to be changed at a later time
     * @param sound the sound to play
     * @param pos the position to play at
     * @param loop whether or not the sound loops
     * @returns the playing sound
     */
    playSound(sound, { x, y }, loop = false) {
        // sound must not be loaded yet
        if (!sound.buffer)
            return console.warn("attempted to use sound before it has loaded");
        const panner = this.ctx.createPanner();
        const source = this.ctx.createBufferSource();
        const active = new ActiveSound(source, panner);
        // configure the panner
        panner.panningModel = "HRTF";
        panner.distanceModel = "linear";
        panner.refDistance = this.minDist;
        panner.maxDistance = this.maxDist;
        panner.rolloffFactor = 1;
        panner.positionX.value = x;
        panner.positionY.value = y;
        panner.connect(this.ctx.destination);
        // configure the sound
        source.buffer = sound.buffer;
        source.loop = loop;
        source.connect(panner);
        // play the sound
        active.start();
        return active;
    }
}
