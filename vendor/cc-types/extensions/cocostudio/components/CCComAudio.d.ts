// Type declarations for src/extensions/cocostudio/components/CCComAudio.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The audio component for Cocostudio. */
    class ComAudio {
        constructor(...args: any[]);
    }
    interface ComAudio {
        /** Construction of ccs.ComAudio */
        ctor(...args: any[]): any;
        /** Initializes a ccs.ComAudio. */
        init(...args: any[]): any;
        /** The callback calls when a audio component enter stage. */
        onExit(...args: any[]): any;
        /** Stops all audios. */
        end(...args: any[]): any;
        /** Preload background music resource */
        preloadBackgroundMusic(pszFilePath: string, ...args: any[]): any;
        /** Play background music */
        playBackgroundMusic(pszFilePath?: string, loop?: boolean, ...args: any[]): any;
        /** Stop background music */
        stopBackgroundMusic(releaseData: string, ...args: any[]): any;
        /** Pause background music */
        pauseBackgroundMusic(...args: any[]): any;
        /** Resume background music */
        resumeBackgroundMusic(...args: any[]): any;
        /** Rewind background music */
        rewindBackgroundMusic(...args: any[]): any;
        /** Indicates whether any background music can be played or not. */
        willPlayBackgroundMusic(...args: any[]): any;
        /** Whether the music is playing. */
        isBackgroundMusicPlaying(...args: any[]): boolean;
        /** The volume of the music max value is 1.0,the min value is 0.0 . */
        getBackgroundMusicVolume(...args: any[]): number;
        /** Set the volume of music. */
        setBackgroundMusicVolume(volume: number, ...args: any[]): any;
        /** The volume of the effects max value is 1.0,the min value is 0.0 . */
        getEffectsVolume(...args: any[]): number;
        /** Set the volume of sound effects. */
        setEffectsVolume(volume: number, ...args: any[]): any;
        /** Play sound effect. */
        playEffect(pszFilePath?: string, loop?: boolean, ...args: any[]): boolean;
        /** Pause playing sound effect. */
        pauseEffect(soundId: number, ...args: any[]): any;
        /** Pause all effects */
        pauseAllEffects(...args: any[]): any;
        /** Resume effect */
        resumeEffect(soundId: number, ...args: any[]): any;
        /** Resume all effects */
        resumeAllEffects(...args: any[]): any;
        /** Stop effect */
        stopEffect(soundId: number, ...args: any[]): any;
        /** stop all effects */
        stopAllEffects(...args: any[]): any;
        /** Preload effect */
        preloadEffect(pszFilePath: string, ...args: any[]): any;
        /** Unload effect */
        unloadEffect(pszFilePath: string, ...args: any[]): any;
        /** File path setter */
        setFile(pszFilePath: string, ...args: any[]): any;
        /** Sets audio component whether plays loop */
        setLoop(loop: boolean, ...args: any[]): any;
        /** Returns the file path of audio component. */
        getFile(...args: any[]): any;
        /** Returns audio component whether plays loop */
        isLoop(...args: any[]): any;
    }
    namespace ComAudio {
        /** allocates and initializes a ComAudio.
         * @deprecated since v3.0, please use new construction instead. */
        function create(...args: any[]): ccs.ComAudio;
    }
}
