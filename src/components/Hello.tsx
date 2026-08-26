import { Center, MeshTransmissionMaterial, Text3D } from "@react-three/drei"

export const Hello = () => {
    const textOptions = {
        size: 2.4,            // bigger in world units so it fills the frame
        height: 0.4,          // extrusion depth (Z thickness)
        curveSegments: 32,    // smoothness of curves (higher = rounder, heavier)
        bevelEnabled: true,   // soft edges — key for “liquid”
        bevelThickness: 0.08,
        bevelSize: 0.05,
        bevelSegments: 8,
        letterSpacing: -0.04, // negative = tighter, more connected
        lineHeight: 1,
    }

    const materialProps = {
        thickness: 0.2,
        roughness: 0,
        transmission: 1,
        ior: 1.2,
        chromaticAberration: 0.02,
        backside: true,
    }

    return (
        <Center>
            <Text3D font="/fonts/Liquid_Unflow_Regular.json" {...textOptions}>
                hello
                <MeshTransmissionMaterial {...materialProps} />
            </Text3D>
        </Center>
    )
}