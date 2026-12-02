Suara Anda, Pilihan Anda! / 你的声音，你的选择！

Open index.html in a browser. The website uses plain HTML, CSS and JavaScript.
The content is in questions.js. To share the quiz, host these files together on an HTTPS website.

The included quiz-qr.png opens the original hosted copy. If you publish elsewhere,
replace that image using your new public or otherwise phone-accessible URL:

python -m pip install "qrcode[pil]"
python -c 'import qrcode, sys; qrcode.make(sys.argv[1]).save("quiz-qr.png")' "https://your-site.example"

The ZIP on the hosted site is a download of these files.
