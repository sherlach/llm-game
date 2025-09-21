import { useRef } from "react";
import { Modal } from "./Modal";
import { BackgroundMusic } from "./BackgroundMusic";
import type { BackgroundMusicRef } from "./BackgroundMusic";

interface IntroModalProps {
    isOpen: boolean;
    onClose: () => void;
    musicSrc?: string;
    musicVolume?: number;
    musicLoop?: boolean;
}

export function IntroModal({
    isOpen,
    onClose,
    musicSrc = "/bgm.mp3",
    musicVolume = 0.2,
    musicLoop = true,
}: IntroModalProps) {
    const bgmRef = useRef<BackgroundMusicRef>(null);

    const handleClose = () => {
        // Start music when user closes modal
        bgmRef.current?.play();
        onClose();
    };

    return (
        <>
            <BackgroundMusic ref={bgmRef} src={musicSrc} volume={musicVolume} loop={musicLoop} />

            <Modal
                isOpen={isOpen}
                onClose={handleClose}
                title="Welcome to the LLM Manipulation Game!"
            >
                <p>
                    Your objective is to experiment with prompts, RAG, and biases to influence the AI.
                    Try to achieve your goal and get the highest score possible!
                </p>
                <p className="mt-3 text-sm text-gray-600">
                    Drag and drop, reorder prompts, and adjust temperature. Then hit submit to see how well you did.
                </p>
                <button
                    onClick={handleClose}
                    className="mt-4 bg-pink-600 text-white rounded-lg px-4 py-2 hover:bg-pink-700"
                >
                    Let’s go!
                </button>
            </Modal>
        </>
    );
}
