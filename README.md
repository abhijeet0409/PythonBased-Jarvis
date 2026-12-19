# PythonBased Jarvis

This is a new, local-only replacement for the incomplete assistant source previously published here. It is not a recovery of the original Eel UI or engine.

## Run

Use Python 3.9 or newer; no packages or API keys are needed.

```sh
python run.py
```

Open http://127.0.0.1:8000/. Use `python run.py --port 8081` if the default port is occupied. Press Ctrl+C to stop.

Try `help`, `time`, `date`, `note buy tea`, `notes`, or `open github`. Website commands prepare an allowlisted link that you click yourself. Notes stay in browser local storage for the current browser and local address. The app never executes shell commands and does not access a microphone, contacts, ADB, or an external service.
