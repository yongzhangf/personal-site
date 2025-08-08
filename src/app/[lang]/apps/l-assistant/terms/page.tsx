import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default async function TermsPage() {

    return (
    <>
      <h1>Terms & Conditions</h1>
      <h2>**License**</h2>
      <div>
        <p>
          - The translation functionality of this project is based on Mozilla&apos;s [Bergamot translation technology](https://github.com/browsermt/bergamot-translator),
            following MPL-2.0 and CC-BY-SA 4.0 licenses. Other parts of the project follow the MIT license.
        </p>
        <p>
          - Text-to-speech functionality is based on Kokoro-82M [hexgrad/Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M),
            following Apache 2.0 license.
        </p>

      </div>

    </>
  );
}
