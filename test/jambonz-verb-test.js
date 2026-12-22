const test = require('tape');
const logger = require('pino')({level: process.env.JAMBONES_LOGLEVEL || 'error'});
const { validate, normalizeJambones } = require('..');

test("validate correct verbs", async (t) => {

  verbs = [
    {
      "verb": "play",
      "url": "https://example.com/example.mp3",
      "timeoutSecs": 10,
      "seekOffset": 8000,
      "actionHook": "/play/action"
    },
    {
      "verb": "conference",
      "name": "test",
      "beep": true,
      "startConferenceOnEnter": false,
      "waitHook": "/confWait",
      "enterHook": "/confEnter"   
    },
    {
      "verb": "config",
      "synthesizer": {
        "voice": "Jenny",
        "vendor": "google",
        "label": "label1"
      },
      "recognizer": {
        "vendor": "google",
        "language": "de-DE",
        "label": "label1"
      },
      "bargeIn": {
        "enable": true,
        "input" : ["speech"],
        "actionHook": "/userInput"
      },
      "transcribe": {
        "enable": true,
        "transcriptionHook": "http://server.com/hook",
        "recognizer": {
          "vendor": "google",
          "language": "de-DE",
        }
      },
      "onHoldMusic": "http://server.com/hold",
      "actionHookDelayAction": {
        "enabled": true,
        "noResponseTimeout": 5,
        "noResponseGiveUpTimeout": 10,
        "retries": 3,
        "actions": [
          {
            "verb": "say",
            "text": "To speak to Sales press 1 or say Sales.  To speak to customer support press 2 or say Support",
            "synthesizer": {
              "vendor": "google",
              "language": "en-US"
            }
          },
          {
            "verb": "play",
            "url": "https://example.com/example.mp3",
            "timeoutSecs": 10,
            "seekOffset": 8000,
            "actionHook": "/play/action"
          }
        ]
      }
    },
    {
      "verb": "config",
      "notifySttLatency": true,
      "recognizer": {
        "vendor": "google",
        "language": "de-DE",
        "label": "label1",
        "assemblyAiOptions": {
          "apiKey": "apikey",
          "serviceVersion": "v3",
          "formatTurns": true,
          "endOfTurnConfidenceThreshold": 0.5,
          "minEndOfTurnSilenceWhenConfident": 500,
          "maxTurnSilence": 2000
        }
      }
    },
    {
      "verb": "config",
      "referHook": "https://referhook.com"
    },
    {
      "verb": "config",
      "referHook": {
        "url": "https://referhook.com"
      }
    },
    {
      "verb": "config",
      "recognizer": {
        "vendor": "google",
        "language": "de-DE",
        "label": "label1",
        "azureOptions": {
          "languageIdMode": "Continuous"
        }
      }
    },
    {
      "verb": "config",
      "record": {
      "action": "startCallRecording",
      "siprecServerURL": ["sip:srs@recording.example.com","sip:srs@recording.example.com"],
      "headers" : {
        "X-Header1": "Value1",
        "X-Header2": "Value2"
      }
      }
    },
    {
      "verb": "config",
      "sipRequestWithinDialogHook": "https://jambonz.or/sipIndialogActionHook"
    },
    {
      "verb": "config",
      "record": {
      "action": "startCallRecording",
      "siprecServerURL": "sip:srs@recording.example.com"
      }
    },
    {
      "verb": "config",
      "record": {
        "action": "pauseCallRecording",
        "type": "cloud",
        "silence": true
      }
    },
    {
      "verb": "dequeue",
      "name": "support",
      "beep": true,
      "timeout": 60,
      "callSid": "call_sid1234"
    },
    {
      "verb": "dial",
      "actionHook": "/outdial",
      "onHoldHook": "/onHoldHook",
      "callerId": "+16173331212",
      "callerName": "Tom",
      "answerOnBridge": true,
      "dtmfCapture": ["*2", "*3"],
      "timeLimit": 10,
      "dtmfHook": {
        "url": "/dtmf",
        "method": "GET"
      },
      "amd": {
        "actionHook": "/answeringMachineDetection",
    
      },
      "target": [
        {
          "type": "phone",
          "number": "+15083084809",
          "trunk": "Twilio"
        },
        {
          "type": "sip",
          "sipUri": "sip:1617333456@sip.trunk1.com",
          "auth": {
            "username": "foo",
            "password": "bar"
          }
        },
        {
          "type": "user",
          "name": "spike@sip.example.com"
        }
      ]
    },
    {
      "verb": "dialogflow",
      "project": "ai-in-rtc-drachtio-tsjjpn",
      "lang": "en-US",
      "credentials": "{\"type\": \"service_account\",\"project_id\": \"prj..",
      "welcomeEvent": "welcome",
      "eventHook": "/dialogflow-event",
      "actionHook": "/dialogflow-action"
    },
    {
      "verb": "dtmf",
      "dtmf": "0276",
      "duration": 250
    },
    {
      "verb": "enqueue",
      "name": "support",
      "actionHook": "/queue-action",
      "waitHook": "/queue-wait",
      "priority": 50
    },
    {
      "verb": "gather",
      "actionHook": "http://example.com/collect",
      "input": ["digits", "speech"],
      "bargein": true,
      "dtmfBargein": true,
      "finishOnKey": "#",
      "numDigits": 5,
      "timeout": 8,
      "recognizer": {
        "vendor": "google",
        "language": "en-US",
        "hints": ["sales", "support"],
        "hintsBoost": 10,
        "fastRecognitionTimeout": 2000,
        "deepgramOptions": {
          "endpointing": 500,
          "noDelay": true,
          "eotThreshold": 500,
          "eotTimeoutMs": 5000,
          "eagerEotThreshold": 200,
          "mipOptOut": true,
          "keyterms": ["hello", "world"],
          "languageHints": ["en", "es", "fr"]
        }
      },
      "say": {
        "text": "To speak to Sales press 1 or say Sales.  To speak to customer support press 2 or say Support",
        "synthesizer": {
          "vendor": "google",
          "language": "en-US",
          "label": "label1",
          "fallbackVendor": "google",
          "fallbackLanguage": "en-US",
          "fallbackLabel": "label1",
          "fallbackVoice": "voice"
        }
      },
      "say": {
        "text": "To speak to Sales press 1 or say Sales.  To speak to customer support press 2 or say Support",
        "instructions": "Voice: High-energy, upbeat, and encouraging, projecting enthusiasm and motivation."
      },
      "say": {
        "text": "To speak to Sales press 1 or say Sales.  To speak to customer support press 2 or say Support",
        "synthesizer": {
          "vendor": "google",
          "language": "en-US",
          "voice": {
            "reportedUsage":"REALTIME",
            "model":"path/to/model",
           },
          "fallbackVendor": "google",
          "fallbackLanguage": "en-US",
          "fallbackLabel": "label1",
          "fallbackVoice": {
            "reportedUsage":"REALTIME",
            "model":"path/to/model",
           }
        }
      }
    },
    {
      "verb": "gather",
      "actionHook": "http://example.com/collect",
      "input": ["digits", "speech"],
      "bargein": true,
      "dtmfBargein": true,
      "finishOnKey": "#",
      "numDigits": 5,
      "timeout": 8,
      "recognizer": {
        "vendor": "verbio",
        "language": "en-US",
        "verbioOptions": {
          "enable_formatting": true,
          "enable_diarization": true,
          "topic": 0,
          "inline_grammar": "this is inline grammar",
          "grammar_uri": "https://grammar_uri.com",
          "label": "label",
          "recognition_timeout": 500,
          "speech_complete_timeout": 500,
          "speech_incomplete_timeout": 500,
        }
      },
    },
    {
      "verb": "gather",
      "actionHook": "http://example.com/collect",
      "input": ["digits", "speech"],
      "bargein": true,
      "dtmfBargein": true,
      "finishOnKey": "#",
      "numDigits": 5,
      "timeout": 8,
      "recognizer": {
        "vendor": "houndify",
        "language": "en-US",
        "houndifyOptions": {
          "requestInfo": {
            "Latitude": 30.6,
            "Longitude": 30.6,
            "City": "Huston"
          },
          "sampleRate": 16000,
          "latitude": 30.6,
          "longitude": 30.6,
          "city": "Huston",
          "state": "CA",
          "country": "US",
          "timeZone": "GMT",
          "domain": "Voice",
          "audioEndpoint": "https://api.houndify.com/v1/audio",
          "maxSilenceSeconds": 5,
          "maxSilenceAfterFullQuerySeconds": 3,
          "maxSilenceAfterPartialQuerySeconds": 2,
          "vadSensitivity": 0.5,
          "vadTimeout": 1000,
          "vadMode": "auto",
          "vadVoiceMs": 250,
          "vadSilenceMs": 500,
          "vadDebug": true,
          "audioFormat": "PCM16",
          "enableNoiseReduction": true,
          "enableProfanityFilter": false,
          "enablePunctuation": true,
          "enableCapitalization": true,
          "confidenceThreshold": 0.7,
          "enableDisfluencyFilter": true,
          "maxResults": 5,
          "enableWordTimestamps": true,
          "maxAlternatives": 3,
          "partialTranscriptInterval": 100,
          "sessionTimeout": 30000,
          "connectionTimeout": 5000,
          "customVocabulary": ["jambonz", "telephony", "voip"],
          "languageModel": "enhanced",
          "audioQueryAbsoluteTimeout": 5
        },
        "gladiaOptions": {
          "post_processing": {
            "summarization": false,
            "summarization_config": {
              "type": "general"
            },
            "chapterization": false
          },
        }
      },
    },
    {
      "verb": "gather",
      "actionHook": "http://example.com/collect",
      "input": ["digits", "speech"],
      "bargein": true,
      "dtmfBargein": true,
      "finishOnKey": "#",
      "numDigits": 5,
      "timeout": 8,
      "recognizer": {
        "vendor": "google",
        "language": "en-US",
        "fallbackVendor": "google",
        "fallbackLanguage": "en-US",
        "fallbackLabel": "label1",
        "hints": ["sales", "support"],
        "hintsBoost": 10,
        "deepgramOptions": {
          "endpointing": true
        }
      },
      "actionHookDelayAction": {
        "noResponseTimeout": 5,
        "noResponseGiveUpTimeout": 10,
        "retries": 3,
        "actions": [
          {
            "verb": "say",
            "text": "To speak to Sales press 1 or say Sales.  To speak to customer support press 2 or say Support",
            "synthesizer": {
              "vendor": "google",
              "language": "en-US"
            }
          },
          {
            "verb": "play",
            "url": "https://example.com/example.mp3",
            "timeoutSecs": 10,
            "seekOffset": 8000,
            "actionHook": "/play/action"
          }
        ]
      }
    },
    {
      "verb": "hangup",
      "headers": {
        "X-Reason" : "maximum call duration exceeded"
      }
    },
    {
      "verb": "leave"
    },
    {
      "verb": "lex",
      "botId": "MTLNerCD9L",
      "botAlias": "z5yY1iYykE",
      "region": "us-east-1",
      "locale": "en_US",
      "credentials": {
        "accessKey": "XXXX",
        "secretAccessKey": "YYYY"
      },
      "passDtmf": true,
      "intent": {"name":"BookHotel"},
      "metadata": {
        "slots": {
          "Location": "Los Angeles"
        },
        "context": {
          "callerId": "+15083084909",
          "customerName": "abc company"
        }
      },
      "tts": {
        "vendor": "google",
        "language": "en-US",
        "voice": "en-US-Wavenet-C"
      },
      "eventHook": "/lex-events"
    },
    {
      "verb": "listen",
      "url": "wss://myrecorder.example.com/calls",
      "mixType" : "stereo"
    },
    {
      "verb": "listen",
      "url": "wss://myrecorder.example.com/calls",
      "mixType" : "stereo",
      "bidirectionalAudio": {
        enabled: true,
        streaming: true,
        sampleRate: 8000
     }
    },
    {
      "verb": "config",
      "listen": {
        "enable": true,
        "url": "wss://myrecorder.example.com/calls",
        "mixType" : "stereo",
        "bidirectionalAudio": {
          enabled: true,
          streaming: true,
          sampleRate: 8000
       }
      }
    },
    {
      "verb": "config",
      "autoStreamTts": true
    },
    {
      "verb": "config",
      "vad": {
        "enable": true,
        "voiceMs": 250,
        "silenceMs": 150,
        "strategy": "one-shot",
        "mode": 2,
        "vendor": "webrtc",
        "threshold": 0.5,
        "speechPadMs": 1000
      }
    },
    {
      "verb": "config",
      "noiseIsolation": {
        "enable": true,
        "vendor": "krisp",
        "level": 3,
        "model": "custom-model"
      }
    },
    {
      "verb": "config",
      "turnTaking": {
        "enable": true,
        "vendor": "krisp",
        "threshold": 0.5,
        "model": "turn-taking-model"
      }
    },
    {
      "verb": "message",
      "to": "15083084809",
      "from": "16173334567",
      "text": "Your one-time passcode is 1234",
      "actionHook": "/sms/action"
    },
    {
      "verb": "pause",
      "length": 3
    },
    {
      "verb": "play",
      "url": "https://example.com/example.mp3",
      "timeoutSecs": 10,
      "seekOffset": 8000,
      "actionHook": "/play/action"
    },
    {
      "verb": "rasa",
      "url": "http://my-assitant.acme.com/webhooks/rest/webhook?token=foobarbazzle",
      "prompt": "Hello there!  What can I do for you today?",
      "eventHook": "/rasa/event",
      "actionHook": "/rasa/action"
    },
    {
      "verb": "redirect",
      "actionHook": "/connectToSales",
    },
    {
      "verb": "say",
      "text": "hi there!",
      "synthesizer" : {
        "vendor": "google",
        "language": "en-US"
      }
    },
    {
      "verb": "sip:decline",
      "status": 480,
      "reason": "Gone Fishing",
      "headers" : {
        "Retry-After": 1800
      }
    },
    {
      "verb": "sip:request",
      "method": "INFO",
      "headers": {
        "X-Metadata": "my sip metadata"
      },
      "actionHook": "/info"
    },
    {
      "verb": "sip:refer",
      "referTo": "+15083084809",
      "actionHook": "/action"
    },
    {
      "verb": "sip:refer",
      "referTo": "+15083084809",
      "referredByDisplayName": "Alice",
      "actionHook": "/action"
    },
    {
      "verb": "tag",
      "data": {
        "foo": "bar",
        "counter": 100,
        "list": [1, 2, "three"]
      }
    },
    {
      "verb": "transcribe",
      "transcriptionHook": "http://example.com/transcribe",
      "recognizer": {
        "vendor": "nvidia",
        "language" : "en-US",
        "interim": true
      }
    },
    {
      "verb": "transcribe",
      "transcriptionHook": "http://example.com/transcribe",
      "recognizer": {
        "vendor": "nvidia",
        "language" : "en-US",
        "interim": true,
        "elevenlabsOptions": {
          "includeTimestamps": true,
          "commitStrategy": "vad",
          "vadSilenceThresholdSecs": 0.8,
          "vadThreshold": 0.5,
          "minSpeechDurationMs": 300,
          "minSilenceDurationMs": 500,
          "enableLogging": false
        }
      }
    },
    {
      "verb": "transcribe",
      "transcriptionHook": "http://example.com/transcribe",
      "recognizer": {
        "vendor": "nvidia",
        "language" : "en-US",
        "customOptions": {
          "sampleRate": 16000
        }
      }
    },
    {
      "verb": "transcribe",
      "transcriptionHook": "http://example.com/transcribe",
      "recognizer": {
        "vendor": "nvidia",
        "language" : "en-US",
        "interim": true,
        "googleOptions": {
          "serviceVersion": "v2",
          "speechStartTimeoutMs": 500,
          "speechEndTimeoutMs": 1000,
          "enableVoiceActivityEvents": true,
          "parentPath": "projects/my-project/locations/global/agent/sessions/1234567890",
          "transcriptNormalization" : [
            {
              "search": "dog",
              "replace": "cat",
              "case_sensitive": true
            }
          ]
        }
      }
    },
    {
      "verb": "rest:dial",
      "account_sid": "1291964182631236912836123912",
      "call_hook": {
        "url": "http://127.0.0.1:3100/",
        "method": "POST",
        "username": "username",
        "password": "password",
      },
      "from": "15583084810",
      "to": {
        "type": "phone",
        "number": "15583084809",
      },
      "tag": {
        "customer": "acme",
        "referenceId": "deadbeef",
      },
      "amd": {
        "actionHook": "/answeringMachineDetection",
    
      },
      "dual_streams": true,
      "timeLimit" : 10
    },
    {
      "verb": "llm",
      "vendor": 'ultravox',
      "model": 'fixie-ai/ultravox',
      "auth": {
        "apiKey": "sk-1234567890abcdefg"
      },
      "llmOptions": {
        "firstSpeaker": 'FIRST_SPEAKER_AGENT',
      },
      "mcpServers": [
        {
          "url": 'https://mcp.example.com',
          "auth": {
            "username": 'username',
            "password": 'password'
          }
        }
      ]
    },
    {
      "verb": "s2s",
      "vendor": "openai",
      "llmOptions": {
        "model": "gpt-4o-realtime"
      }
    },
    {
      "verb": "openai_s2s",
      "llmOptions": {
        "model": "gpt-4o-realtime"
      }
    },
    {
      "verb": "google_s2s",
      "llmOptions": {
        "model": "gemini-2.0-flash"
      }
    },
    {
      "verb": "elevenlabs_s2s",
      "llmOptions": {
        "agentId": "agent-123"
      }
    },
    {
      "verb": "stream",
      "url": "wss://myrecorder.example.com/calls",
      "mixType": "stereo"
    },
    {
      "verb": "pipeline",
      "stt": {
        "vendor": "google",
        "language": "en-US"
      },
      "tts": {
        "vendor": "google",
        "language": "en-US"
      },
      "llm": {
        "vendor": "openai",
        "llmOptions": {
          "model": "gpt-4o"
        }
      },
      "actionHook": "/pipeline/action",
      "eventHook": "/pipeline/event",
      "toolHook": "/pipeline/tool"
    },
    {
      "verb": "transcribe",
      "transcriptionHook": "http://example.com/transcribe",
      "recognizer": {
        "vendor": "speechmatics",
        "language": "en",
        "speechmaticsOptions": {
          "transcription_config": {
            "language": "en",
            "enable_partials": true,
            "max_delay": 2,
            "conversation_config": {
              "end_of_utterance_silence_trigger": 0.5
            }
          }
        }
      }
    }
  ];
  try {
    validate(logger, verbs);
    t.ok(1 == 1,'successfully validate verbs');
  } catch(err) {
    t.fail('validate should not fail here. with reason: ' + err);
  }
  
  t.end();
});

test('invalid test', async (t) => {
  verbs = [
    {
      "verb": "play",
      "timeoutSecs": 10,
      "seekOffset": 8000,
      "actionHook": "/play/action"
    }
  ];
  try {
    validate(logger, verbs);
    t.fail('validate should not fail here. with reason: ' + err);
  } catch(err) {
    t.ok(1 == 1,'successfully validate verbs');
  }

  t.end();
});

test('verb synonyms: stream is synonym for listen', async (t) => {
  // "verb" format
  const result1 = normalizeJambones(logger, [
    {"verb": "stream", "url": "wss://example.com/calls", "mixType": "stereo"}
  ]);
  t.equal(Object.keys(result1[0])[0], 'listen', 'stream verb is rewritten to listen');
  t.equal(result1[0].listen.url, 'wss://example.com/calls', 'data is preserved');

  // object-key format
  const result2 = normalizeJambones(logger, [
    {"stream": {"url": "wss://example.com/calls"}}
  ]);
  t.equal(Object.keys(result2[0])[0], 'listen', 'stream key is rewritten to listen');

  // validate passes
  try {
    validate(logger, [{"verb": "stream", "url": "wss://example.com/calls"}]);
    t.pass('stream verb validates successfully');
  } catch (err) {
    t.fail('stream verb should validate: ' + err);
  }
  t.end();
});

test('verb synonyms: s2s is synonym for llm', async (t) => {
  const result = normalizeJambones(logger, [
    {"verb": "s2s", "vendor": "openai", "llmOptions": {"model": "gpt-4o"}}
  ]);
  t.equal(Object.keys(result[0])[0], 'llm', 's2s verb is rewritten to llm');
  t.equal(result[0].llm.vendor, 'openai', 'vendor is preserved');
  t.equal(result[0].llm.llmOptions.model, 'gpt-4o', 'llmOptions preserved');

  try {
    validate(logger, [{"verb": "s2s", "vendor": "openai", "llmOptions": {"model": "gpt-4o"}}]);
    t.pass('s2s verb validates successfully');
  } catch (err) {
    t.fail('s2s verb should validate: ' + err);
  }
  t.end();
});

test('vendor shortcuts: openai_s2s injects vendor', async (t) => {
  const result = normalizeJambones(logger, [
    {"verb": "openai_s2s", "llmOptions": {"model": "gpt-4o-realtime"}}
  ]);
  t.equal(Object.keys(result[0])[0], 'llm', 'openai_s2s is rewritten to llm');
  t.equal(result[0].llm.vendor, 'openai', 'vendor is injected');
  t.equal(result[0].llm.llmOptions.model, 'gpt-4o-realtime', 'llmOptions preserved');

  try {
    validate(logger, [{"verb": "openai_s2s", "llmOptions": {"model": "gpt-4o-realtime"}}]);
    t.pass('openai_s2s validates successfully');
  } catch (err) {
    t.fail('openai_s2s should validate: ' + err);
  }
  t.end();
});

test('vendor shortcuts: all vendors work', async (t) => {
  const vendors = [
    'openai', 'microsoft', 'google', 'elevenlabs', 'deepgram', 'voiceagent', 'ultravox'
  ];
  for (const vendor of vendors) {
    const verbName = `${vendor}_s2s`;
    const result = normalizeJambones(logger, [
      {"verb": verbName, "llmOptions": {}}
    ]);
    t.equal(Object.keys(result[0])[0], 'llm', `${verbName} rewrites to llm`);
    t.equal(result[0].llm.vendor, vendor, `${verbName} injects vendor=${vendor}`);
  }
  t.end();
});

test('vendor shortcuts: object-key format works', async (t) => {
  const result = normalizeJambones(logger, [
    {"google_s2s": {"llmOptions": {"model": "gemini-2.0-flash"}}}
  ]);
  t.equal(Object.keys(result[0])[0], 'llm', 'google_s2s key is rewritten to llm');
  t.equal(result[0].llm.vendor, 'google', 'vendor is injected');
  t.equal(result[0].llm.llmOptions.model, 'gemini-2.0-flash', 'llmOptions preserved');
  t.end();
});

test('vendor shortcuts: explicit vendor in data overrides injected vendor', async (t) => {
  const result = normalizeJambones(logger, [
    {"verb": "openai_s2s", "vendor": "custom", "llmOptions": {}}
  ]);
  t.equal(result[0].llm.vendor, 'custom', 'explicit vendor takes precedence');
  t.end();
});

test('non-synonym verbs are unchanged', async (t) => {
  const result = normalizeJambones(logger, [
    {"verb": "say", "text": "hello"}
  ]);
  t.equal(Object.keys(result[0])[0], 'say', 'say verb is not transformed');

  const result2 = normalizeJambones(logger, [
    {"llm": {"vendor": "openai", "llmOptions": {}}}
  ]);
  t.equal(Object.keys(result2[0])[0], 'llm', 'llm verb is not transformed');
  t.end();
});

test('dial: srtpEncryption sdes/dtls validate; invalid value rejected', async (t) => {
  for (const mode of ['sdes', 'dtls']) {
    try {
      validate(logger, [{
        "verb": "dial",
        "target": [{"type": "sip", "sipUri": "sips:alice@example.com;transport=tls"}],
        "srtpEncryption": mode
      }]);
      t.pass(`dial with srtpEncryption=${mode} validates`);
    } catch (err) {
      t.fail(`dial srtpEncryption=${mode} should validate: ${err}`);
    }
  }

  try {
    validate(logger, [{
      "verb": "dial",
      "target": [{"type": "sip", "sipUri": "sips:alice@example.com"}],
      "srtpEncryption": "aes"
    }]);
    t.fail('dial with invalid srtpEncryption should not validate');
  } catch (err) {
    t.ok(/must be one of/.test(err.message), 'invalid srtpEncryption value rejected');
  }
  t.end();
});