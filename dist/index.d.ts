type Vec2D = {
    x: number;
    y: number;
};
export declare class Sound {
    private url;
    /**
     * The AudioBuffer for this Sound
     */
    buffer?: AudioBuffer;
    /**
     * Loads a sound from a url for use by an AudioManager
     * @param url The url of the sound
     */
    constructor(url: string);
    /**
     * Loads the sound
     */
    private load;
}
export declare class ActiveSound {
    private source;
    private panner;
    /**
     * Whether or not the sound is still playing
     */
    isOver: boolean;
    /**
     * Interface for managing a Sound that is currently playing
     * @param source the audio source
     * @param panner the audio panner
     */
    constructor(source: AudioBufferSourceNode, panner: PannerNode);
    /**
     * Stop the ActiveSound from playing
     */
    stop(): void;
    /**
     * Start the ActiveSound
     */
    start(): void;
    /**
     * Sets a new position for this sound
     * @param pos the new position
     */
    setPosition({ x, y }: Vec2D): void;
}
export declare class AudioManager {
    private ctx;
    private minDist;
    private maxDist;
    /**
     * Interface for playing and managing spatial audio
     * @param minDist the distance at which volume is 100%
     * @param maxDist the furthest distance that can be heard
     */
    constructor(minDist: number, maxDist: number);
    /**
     * Update the scaling of the listener
     * @param minDist the distance at which volume is 100%
     * @param maxDist the furthest distance that can be heard
     */
    setDistances(minDist: number, maxDist: number): void;
    /**
     * Updates the current position of the audio listener
     * @param pos the position of the listener
     */
    setPosition({ x, y }: Vec2D): void;
    /**
     * Updates the orientation of the listener, useful for if your 2D camera rotates
     * @param forward the forward vector
     * @param up the upward vector
     */
    setOrientation(forward: Vec2D, up: Vec2D): void;
    /**
     * Plays a sound at a given location and allows the sounds position to be changed at a later time
     * @param sound the sound to play
     * @param pos the position to play at
     * @param loop whether or not the sound loops
     * @returns the playing sound
     */
    playSound(sound: Sound, { x, y }: Vec2D, loop?: boolean): ActiveSound | void;
}
export {};
