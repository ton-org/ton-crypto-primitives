/**
 * Copyright (c) Whales Corp. 
 * All Rights Reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

const MAX_RANDOM_BYTES = 65536;

function fillRandomBytes(target: Uint8Array): Uint8Array {
    const webCrypto = globalThis.crypto;
    for (let offset = 0; offset < target.byteLength; offset += MAX_RANDOM_BYTES) {
        const chunkLen = Math.min(MAX_RANDOM_BYTES, target.byteLength - offset);
        webCrypto.getRandomValues(target.subarray(offset, offset + chunkLen));
    }
    return target;
}

export function getSecureRandomBytes(size: number): Buffer {
    return Buffer.from(fillRandomBytes(new Uint8Array(size)));
}

export function getSecureRandomWords(size: number): Uint16Array {
    const words = new Uint16Array(size);
    fillRandomBytes(new Uint8Array(words.buffer, words.byteOffset, words.byteLength));
    return words;
}
