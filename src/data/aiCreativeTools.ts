export type AICreativeTool = {
  name: string;
  slug: string;
  category: 'Apps & interfaces' | 'Image models' | 'Video models' | 'Image & video helpers';
  description: string;
  free: string;
  url: string;
  linkLabel: string;
};

const DIRECTORY: AICreativeTool[] = [
  {
    "name": "chaiNNer",
    "slug": "chainner",
    "category": "Apps & interfaces",
    "description": "A node-based local app for chaining upscale, restore and other image-processing models. Useful when you want a pipeline, not a single click.",
    "free": "Free and open source (GPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/chaiNNer-org/chaiNNer",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Comfy Desktop",
    "slug": "comfy-desktop",
    "category": "Apps & interfaces",
    "description": "Official desktop app from Comfy Org. Install it on your own hardware and run the same open models without setting up the terminal yourself.",
    "free": "The official desktop build is free to download from Comfy Org. You run it on your own computer, with no card required for the app itself.",
    "url": "https://www.comfy.org/download",
    "linkLabel": "Official download"
  },
  {
    "name": "ComfyUI",
    "slug": "comfyui",
    "category": "Apps & interfaces",
    "description": "The most used open-source node editor for local image and video generation. Official templates cover Flux, Qwen-Image, Z-Image, Wan, LTX and more.",
    "free": "Free and open source (GPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://www.comfy.org/",
    "linkLabel": "Official site"
  },
  {
    "name": "ComfyUI Manager",
    "slug": "comfyui-manager",
    "category": "Apps & interfaces",
    "description": "The official Comfy Org extension manager. Install, update and disable custom nodes from inside ComfyUI.",
    "free": "Free and open source (GPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/Comfy-Org/ComfyUI-Manager",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "DiffusionBee",
    "slug": "diffusionbee",
    "category": "Apps & interfaces",
    "description": "A one-click Mac app for running Stable Diffusion locally, including on Apple silicon. Official site and GitHub are still live.",
    "free": "Free and open source (AGPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://diffusionbee.com/",
    "linkLabel": "Official site"
  },
  {
    "name": "Draw Things",
    "slug": "draw-things",
    "category": "Apps & interfaces",
    "description": "A native AI image and video app for iPhone, iPad and Mac. It runs models on Apple hardware, including offline local generation.",
    "free": "The official app is free to download. The Draw Things community project is GPL-3.0. You run models on your own Apple device, with no card required for the official app itself.",
    "url": "https://drawthings.ai/",
    "linkLabel": "Official site"
  },
  {
    "name": "Easy Diffusion",
    "slug": "easy-diffusion",
    "category": "Apps & interfaces",
    "description": "A one-click local installer and browser UI for Stable Diffusion. Aimed at people who want to start without a complicated setup.",
    "free": "Free to download from the official GitHub repo. The project's LICENSE grants use free of charge, with extra use-based restrictions in that file. Read the official LICENSE before commercial use.",
    "url": "https://github.com/easydiffusion/easydiffusion",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Fooocus",
    "slug": "fooocus",
    "category": "Apps & interfaces",
    "description": "A simple local Midjourney-style interface by lllyasviel. Focus on the prompt; the app handles many quality settings for you.",
    "free": "Free and open source (GPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/lllyasviel/Fooocus",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "FramePack",
    "slug": "framepack",
    "category": "Apps & interfaces",
    "description": "lllyasviel's local tool for making video diffusion practical on a consumer GPU, by generating frames in a packed, memory-efficient way.",
    "free": "Free to download from the official GitHub repo (lllyasviel/FramePack) and run on your own computer. No card. Read the repository license and README before commercial use.",
    "url": "https://github.com/lllyasviel/FramePack",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "InvokeAI",
    "slug": "invokeai",
    "category": "Apps & interfaces",
    "description": "A polished local studio for image generation and canvas editing. The community edition is open source and runs on your own machine.",
    "free": "Free and open source (Apache 2.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/invoke-ai/InvokeAI",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Kohya SS",
    "slug": "kohya-ss",
    "category": "Apps & interfaces",
    "description": "The well-known local GUI for training and fine-tuning image models (including LoRA) on your own GPU.",
    "free": "Free and open source (Apache 2.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/bmaltais/kohya_ss",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Krita AI Diffusion",
    "slug": "krita-ai-diffusion",
    "category": "Apps & interfaces",
    "description": "Officially maintained plugin that puts local (or managed) image generation, inpaint and outpaint inside Krita, the free painting app.",
    "free": "Free and open source (GPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick. Krita itself is also free and open source.",
    "url": "https://github.com/Acly/krita-ai-diffusion",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "LivePortrait",
    "slug": "liveportrait",
    "category": "Apps & interfaces",
    "description": "Official Kuaishou / Kling research tool that animates a portrait from a driving video, running locally.",
    "free": "Free and open source (MIT). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/KlingAIResearch/LivePortrait",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Mochi Diffusion",
    "slug": "mochi-diffusion",
    "category": "Apps & interfaces",
    "description": "A native macOS app that runs Stable Diffusion on Apple silicon using Apple's ML stack, fully on your machine.",
    "free": "Free and open source. The official repository is MochiDiffusion/MochiDiffusion on GitHub. You run it locally on a Mac, with no card.",
    "url": "https://github.com/MochiDiffusion/MochiDiffusion",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Pinokio",
    "slug": "pinokio",
    "category": "Apps & interfaces",
    "description": "A local browser that can install and run AI apps for you with one click, including many image and video tools.",
    "free": "Free and open source (MIT). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/pinokiocomputer/pinokio",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "SD.Next",
    "slug": "sd-next",
    "category": "Apps & interfaces",
    "description": "Vlad Mandic's all-in-one local UI. It can back onto Diffusers or other backends and run many current open image and video models.",
    "free": "Free and open source (Apache 2.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/vladmandic/sdnext",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Stability Matrix",
    "slug": "stability-matrix",
    "category": "Apps & interfaces",
    "description": "A package manager and launcher for local AI image apps. Install ComfyUI, WebUI and others, and keep models in one library.",
    "free": "Free and open source (AGPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/LykosAI/StabilityMatrix",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Stable Diffusion WebUI",
    "slug": "stable-diffusion-webui",
    "category": "Apps & interfaces",
    "description": "The original Automatic1111 web UI. A familiar browser interface for running Stable Diffusion and compatible models on your own PC.",
    "free": "Free and open source (AGPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Stable Diffusion WebUI Forge",
    "slug": "stable-diffusion-webui-forge",
    "category": "Apps & interfaces",
    "description": "A well-known Automatic1111 fork by lllyasviel that focuses on faster loading and lower VRAM for local image generation.",
    "free": "Free and open source (AGPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/lllyasviel/stable-diffusion-webui-forge",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "SwarmUI",
    "slug": "swarmui",
    "category": "Apps & interfaces",
    "description": "A friendly front end (by the developer of Swarm) that can drive ComfyUI in the background for local image and video generation.",
    "free": "Free and open source (MIT). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/mcmonkeyprojects/SwarmUI",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Upscayl",
    "slug": "upscayl",
    "category": "Apps & interfaces",
    "description": "A free desktop upscaler for Linux, macOS and Windows. Drop in a photo, pick a model, and enlarge it locally.",
    "free": "Free and open source (AGPL-3.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://upscayl.org/",
    "linkLabel": "Official site"
  },
  {
    "name": "WanGP",
    "slug": "wangp",
    "category": "Apps & interfaces",
    "description": "A local web app for GPU-poor machines. It wraps Wan, LTX, Hunyuan Video, Flux, Qwen-Image and other open models in one interface, with optional Colab.",
    "free": "Free to download from the official GitHub repo and run on your own GPU. The README describes it as open source; the repo does not publish a standard SPDX license file, so read the README before commercial use.",
    "url": "https://github.com/deepbeepmeep/WanGP",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "AuraFlow v0.3",
    "slug": "auraflow-v0-3",
    "category": "Image models",
    "description": "Official AuraFlow v0.3 text-to-image model from fal, with Apache 2.0 weights you can run locally.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/fal/AuraFlow-v0.3",
    "linkLabel": "Official model card"
  },
  {
    "name": "ERNIE-Image",
    "slug": "ernie-image",
    "category": "Image models",
    "description": "Official Baidu ERNIE-Image model, Apache 2.0, listed in the ComfyUI open-weights catalog.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/baidu/ERNIE-Image",
    "linkLabel": "Official model card"
  },
  {
    "name": "FIBO",
    "slug": "fibo",
    "category": "Image models",
    "description": "Official BRIA FIBO image model, also listed in the ComfyUI open-weights catalog.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as BRIA FIBO license (bria-fibo). Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/briaai/FIBO",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.1 [dev]",
    "slug": "flux-1-dev",
    "category": "Image models",
    "description": "The widely used FLUX.1 dev text-to-image model from Black Forest Labs. Official weights are on Hugging Face behind the lab's license gate.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as FLUX.1 [dev] Non-Commercial License. Personal and non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.1-dev",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.1 [schnell]",
    "slug": "flux-1-schnell",
    "category": "Image models",
    "description": "The original few-step FLUX.1 model from Black Forest Labs. Apache 2.0 weights, still a solid local workhorse.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.1-schnell",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.1 Fill [dev]",
    "slug": "flux-1-fill-dev",
    "category": "Image models",
    "description": "Official FLUX.1 inpainting / fill model from Black Forest Labs, for editing regions of an image locally.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as FLUX.1 [dev] Non-Commercial License. Personal and non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.1-Fill-dev",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.1 Kontext [dev]",
    "slug": "flux-1-kontext-dev",
    "category": "Image models",
    "description": "Official FLUX.1 model for editing an image from a prompt while keeping context, from Black Forest Labs.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as FLUX.1 [dev] Non-Commercial License. Personal and non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.1 Krea [dev]",
    "slug": "flux-1-krea-dev",
    "category": "Image models",
    "description": "A Krea-tuned official FLUX.1 dev variant published by Black Forest Labs for local text-to-image use.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as FLUX.1 [dev] Non-Commercial License. Personal and non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.1-Krea-dev",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.2 [dev]",
    "slug": "flux-2-dev",
    "category": "Image models",
    "description": "Black Forest Labs' 32B-class FLUX.2 dev model for generation and reference editing. Weights are on the official Hugging Face card.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as FLUX Non-Commercial License. Personal and non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.2-dev",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.2 [klein] 4B",
    "slug": "flux-2-klein-4b",
    "category": "Image models",
    "description": "Black Forest Labs' compact FLUX.2 model for generation and editing. The 4B weights are Apache 2.0 and are the practical Flux default on a consumer GPU.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.2-klein-4B",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.2 [klein] 9B",
    "slug": "flux-2-klein-9b",
    "category": "Image models",
    "description": "The larger klein variant from Black Forest Labs. Official card puts it under the FLUX Non-Commercial License.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as FLUX Non-Commercial License. Personal and non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.2-klein-9B",
    "linkLabel": "Official model card"
  },
  {
    "name": "FLUX.2 [klein] base 4B",
    "slug": "flux-2-klein-base-4b",
    "category": "Image models",
    "description": "The base (undistilled) 4B FLUX.2 klein weights from Black Forest Labs. Official card marks them Apache 2.0.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/black-forest-labs/FLUX.2-klein-base-4B",
    "linkLabel": "Official model card"
  },
  {
    "name": "HiDream-I1 Fast",
    "slug": "hidream-i1-fast",
    "category": "Image models",
    "description": "Official fast HiDream-I1 variant. MIT-licensed, meant for quicker local generation.",
    "free": "The official weights are free to download (MIT). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/HiDream-ai/HiDream-I1-Fast",
    "linkLabel": "Official model card"
  },
  {
    "name": "HiDream-I1 Full",
    "slug": "hidream-i1-full",
    "category": "Image models",
    "description": "Official full-size HiDream-I1 image model. MIT-licensed weights from HiDream-ai.",
    "free": "The official weights are free to download (MIT). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/HiDream-ai/HiDream-I1-Full",
    "linkLabel": "Official model card"
  },
  {
    "name": "HunyuanImage 2.1",
    "slug": "hunyuanimage-2-1",
    "category": "Image models",
    "description": "Official Tencent HunyuanImage 2.1 weights for local text-to-image.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Tencent Hunyuan Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/tencent/HunyuanImage-2.1",
    "linkLabel": "Official model card"
  },
  {
    "name": "HunyuanImage 3.0",
    "slug": "hunyuanimage-3-0",
    "category": "Image models",
    "description": "Official Tencent HunyuanImage 3.0 weights, a later Hunyuan image model on Hugging Face.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Tencent Hunyuan Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/tencent/HunyuanImage-3.0",
    "linkLabel": "Official model card"
  },
  {
    "name": "Janus-Pro-7B",
    "slug": "janus-pro-7b",
    "category": "Image models",
    "description": "DeepSeek's official 7B multimodal Janus-Pro model. It can understand and generate images. MIT-licensed weights.",
    "free": "The official weights are free to download (MIT). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/deepseek-ai/Janus-Pro-7B",
    "linkLabel": "Official model card"
  },
  {
    "name": "Kandinsky 3",
    "slug": "kandinsky-3",
    "category": "Image models",
    "description": "Official Kandinsky 3 text-to-image model from the Kandinsky community org. Apache 2.0 weights.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/kandinsky-community/kandinsky-3",
    "linkLabel": "Official model card"
  },
  {
    "name": "Kolors",
    "slug": "kolors",
    "category": "Image models",
    "description": "Official Kolors text-to-image model from Kwai, with Apache 2.0 weights.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Kwai-Kolors/Kolors",
    "linkLabel": "Official model card"
  },
  {
    "name": "LongCat-Image",
    "slug": "longcat-image",
    "category": "Image models",
    "description": "Official Meituan LongCat image model, Apache 2.0, listed in the ComfyUI open-weights catalog.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/meituan-longcat/LongCat-Image",
    "linkLabel": "Official model card"
  },
  {
    "name": "Lumina-Image 2.0",
    "slug": "lumina-image-2-0",
    "category": "Image models",
    "description": "Official Lumina-Image 2.0 weights from Alpha-VLLM, Apache 2.0, for local text-to-image.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Alpha-VLLM/Lumina-Image-2.0",
    "linkLabel": "Official model card"
  },
  {
    "name": "PixArt-Sigma",
    "slug": "pixart-sigma",
    "category": "Image models",
    "description": "Official PixArt-Sigma XL 1024 text-to-image model (PixArt-alpha). A strong open alternative from the PixArt line.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as CreativeML Open RAIL++ license. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/PixArt-alpha/PixArt-Sigma-XL-2-1024-MS",
    "linkLabel": "Official model card"
  },
  {
    "name": "Playground v2.5",
    "slug": "playground-v2-5",
    "category": "Image models",
    "description": "Official Playground v2.5 aesthetic 1024px image model, with weights on Hugging Face.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Playground v2.5 Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/playgroundai/playground-v2.5-1024px-aesthetic",
    "linkLabel": "Official model card"
  },
  {
    "name": "Qwen-Image",
    "slug": "qwen-image",
    "category": "Image models",
    "description": "The original official Qwen-Image text-to-image model. Apache 2.0 weights, known for typography and bilingual prompts.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Qwen/Qwen-Image",
    "linkLabel": "Official model card"
  },
  {
    "name": "Qwen-Image 2.1",
    "slug": "qwen-image-2-1",
    "category": "Image models",
    "description": "Official Qwen-Image 2.1 weights from the Qwen team. Used for local generation and editing; compact GGUF builds are discussed widely, but this card is the official source.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Qwen Research license. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/Qwen/Qwen-Image-2.1",
    "linkLabel": "Official model card"
  },
  {
    "name": "Qwen-Image-2512",
    "slug": "qwen-image-2512",
    "category": "Image models",
    "description": "A current official Qwen-Image release (Apache 2.0) from the Qwen team, for local text-to-image including readable text in images.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Qwen/Qwen-Image-2512",
    "linkLabel": "Official model card"
  },
  {
    "name": "Qwen-Image-Edit",
    "slug": "qwen-image-edit",
    "category": "Image models",
    "description": "Official Qwen image-editing model. Change an existing picture from a prompt, locally, with Apache 2.0 weights.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Qwen/Qwen-Image-Edit",
    "linkLabel": "Official model card"
  },
  {
    "name": "Qwen-Image-Edit-2509",
    "slug": "qwen-image-edit-2509",
    "category": "Image models",
    "description": "A later official Qwen image-editing release (September 2025 tag on the card). Apache 2.0, local image-to-image.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Qwen/Qwen-Image-Edit-2509",
    "linkLabel": "Official model card"
  },
  {
    "name": "Qwen-Image-Layered",
    "slug": "qwen-image-layered",
    "category": "Image models",
    "description": "Official Qwen model for layered / composable image generation, with Apache 2.0 weights on Hugging Face.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Qwen/Qwen-Image-Layered",
    "linkLabel": "Official model card"
  },
  {
    "name": "Sana 1600M",
    "slug": "sana-1600m",
    "category": "Image models",
    "description": "Official NVIDIA / Efficient-Large-Model Sana 1600M 1024px image model. Apache 2.0, designed to be efficient for its quality.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Efficient-Large-Model/Sana_1600M_1024px_BF16",
    "linkLabel": "Official model card"
  },
  {
    "name": "SDXL Turbo",
    "slug": "sdxl-turbo",
    "category": "Image models",
    "description": "Stability AI's few-step SDXL variant for much faster local image generation.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Stability AI Non-Commercial Community License (sai-nc-community). Non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/stabilityai/sdxl-turbo",
    "linkLabel": "Official model card"
  },
  {
    "name": "SDXL-Lightning",
    "slug": "sdxl-lightning",
    "category": "Image models",
    "description": "ByteDance's official few-step SDXL accelerators. Run them locally on top of SDXL for faster images.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as CreativeML Open RAIL++ license. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/ByteDance/SDXL-Lightning",
    "linkLabel": "Official model card"
  },
  {
    "name": "Stable Cascade",
    "slug": "stable-cascade",
    "category": "Image models",
    "description": "Official Stability AI Cascade image model, a faster architecture than classic SDXL, with weights on the official card.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Stable Cascade Non-Commercial Community License. Non-commercial limits are stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/stabilityai/stable-cascade",
    "linkLabel": "Official model card"
  },
  {
    "name": "Stable Diffusion 1.5",
    "slug": "stable-diffusion-1-5",
    "category": "Image models",
    "description": "The classic SD 1.5 checkpoint, now hosted at the official stable-diffusion-v1-5 organization. Light enough for older GPUs and a huge ControlNet ecosystem.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as CreativeML OpenRAIL-M license. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5",
    "linkLabel": "Official model card"
  },
  {
    "name": "Stable Diffusion 3.5 Large",
    "slug": "stable-diffusion-3-5-large",
    "category": "Image models",
    "description": "The larger official SD 3.5 model from Stability AI. More demand on VRAM; weights are on the official card.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Stability AI Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/stabilityai/stable-diffusion-3.5-large",
    "linkLabel": "Official model card"
  },
  {
    "name": "Stable Diffusion 3.5 Large Turbo",
    "slug": "stable-diffusion-3-5-large-turbo",
    "category": "Image models",
    "description": "Official few-step (turbo) variant of SD 3.5 Large from Stability AI, for faster local runs.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Stability AI Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/stabilityai/stable-diffusion-3.5-large-turbo",
    "linkLabel": "Official model card"
  },
  {
    "name": "Stable Diffusion 3.5 Medium",
    "slug": "stable-diffusion-3-5-medium",
    "category": "Image models",
    "description": "Stability AI's official SD 3.5 Medium weights, sized for higher-quality local generation than SDXL on a capable GPU.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Stability AI Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/stabilityai/stable-diffusion-3.5-medium",
    "linkLabel": "Official model card"
  },
  {
    "name": "Stable Diffusion XL",
    "slug": "stable-diffusion-xl",
    "category": "Image models",
    "description": "Stability AI's SDXL 1.0 base model. Still one of the easiest high-quality local image models to run, with a huge ecosystem of add-ons.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as CreativeML Open RAIL++ license. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0",
    "linkLabel": "Official model card"
  },
  {
    "name": "Z-Image",
    "slug": "z-image",
    "category": "Image models",
    "description": "The base official Z-Image weights from Tongyi / Alibaba. Apache 2.0, for local text-to-image.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Tongyi-MAI/Z-Image",
    "linkLabel": "Official model card"
  },
  {
    "name": "Z-Image-Turbo",
    "slug": "z-image-turbo",
    "category": "Image models",
    "description": "Tongyi / Alibaba's fast Z-Image model. Official Apache 2.0 weights for local text-to-image, also listed in the ComfyUI open-weights catalog.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Tongyi-MAI/Z-Image-Turbo",
    "linkLabel": "Official model card"
  },
  {
    "name": "AuraSR",
    "slug": "aurasr",
    "category": "Image & video helpers",
    "description": "Official fal AuraSR GAN super-resolution model for real-world image upscaling, with a public GitHub repo and Hugging Face card.",
    "free": "Free to download from the official GitHub repo and Hugging Face card. The GitHub repo is licensed CC BY-SA 4.0. Read that license for share-alike terms.",
    "url": "https://github.com/fal-ai/aura-sr",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "BiRefNet",
    "slug": "birefnet",
    "category": "Image & video helpers",
    "description": "Official BiRefNet high-quality background-removal / dichotomic segmentation model. MIT-licensed weights.",
    "free": "The official weights are free to download (MIT). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/ZhengPeng7/BiRefNet",
    "linkLabel": "Official model card"
  },
  {
    "name": "CodeFormer",
    "slug": "codeformer",
    "category": "Image & video helpers",
    "description": "Official S-Lab face-restoration model (NeurIPS 2022). Restores faces in old or messy photos, locally.",
    "free": "Free to download from the official GitHub repo under the S-Lab License 1.0, which allows redistribution and use for non-commercial purposes, as stated in that LICENSE file.",
    "url": "https://github.com/sczhou/CodeFormer",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "ControlNet",
    "slug": "controlnet",
    "category": "Image & video helpers",
    "description": "The original official ControlNet project by lllyasviel. Steer a local image model with edges, depth, pose and other maps.",
    "free": "Free and open source (Apache 2.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/lllyasviel/ControlNet",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "ControlNet Canny SDXL",
    "slug": "controlnet-canny-sdxl",
    "category": "Image & video helpers",
    "description": "Official Diffusers ControlNet Canny weights for SDXL, so you can guide SDXL with edge maps locally.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as CreativeML Open RAIL++ license. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/diffusers/controlnet-canny-sdxl-1.0",
    "linkLabel": "Official model card"
  },
  {
    "name": "Depth Anything V2",
    "slug": "depth-anything-v2",
    "category": "Image & video helpers",
    "description": "Official Depth Anything V2 Large model from the Depth Anything team. Estimates depth maps you can feed into ControlNet or 3D workflows.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as CC BY-NC 4.0. Non-commercial use only, as stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/depth-anything/Depth-Anything-V2-Large",
    "linkLabel": "Official model card"
  },
  {
    "name": "GFPGAN",
    "slug": "gfpgan",
    "category": "Image & video helpers",
    "description": "Official Tencent ARC face-restoration model. Widely used locally to clean faces after generation or upscaling.",
    "free": "Free to download from the official GitHub repo. The official LICENSE says GFPGAN is licensed under Apache License 2.0, except for listed third-party components.",
    "url": "https://github.com/TencentARC/GFPGAN",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Hunyuan3D 2",
    "slug": "hunyuan3d-2",
    "category": "Image & video helpers",
    "description": "Official Tencent Hunyuan3D 2 model for generating 3D assets locally, listed in the ComfyUI open-weights catalog.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Tencent Hunyuan Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/tencent/Hunyuan3D-2",
    "linkLabel": "Official model card"
  },
  {
    "name": "Hunyuan3D 2.1",
    "slug": "hunyuan3d-2-1",
    "category": "Image & video helpers",
    "description": "A later official Tencent Hunyuan3D 2.1 release, with weights on Hugging Face.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Tencent Hunyuan Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/tencent/Hunyuan3D-2.1",
    "linkLabel": "Official model card"
  },
  {
    "name": "IC-Light",
    "slug": "ic-light",
    "category": "Image & video helpers",
    "description": "lllyasviel's official local relighting tool. Change the lighting on a subject while keeping the scene consistent.",
    "free": "Free and open source (Apache 2.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/lllyasviel/IC-Light",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "InstantID",
    "slug": "instantid",
    "category": "Image & video helpers",
    "description": "Official InstantID project for keeping a person's identity in new images, without a long training run. Apache 2.0, runs locally.",
    "free": "Free and open source (Apache 2.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/instantX-research/InstantID",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "IP-Adapter",
    "slug": "ip-adapter",
    "category": "Image & video helpers",
    "description": "Official IP-Adapter weights (h94) for image-prompt conditioning. Apache 2.0, used widely in ComfyUI and Diffusers.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/h94/IP-Adapter",
    "linkLabel": "Official model card"
  },
  {
    "name": "Real-ESRGAN",
    "slug": "real-esrgan",
    "category": "Image & video helpers",
    "description": "The classic open-source upscaler for images and video frames. Official code is BSD-3-Clause; you run it locally.",
    "free": "Free and open source (BSD-3-Clause). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/xinntao/Real-ESRGAN",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "RMBG 2.0",
    "slug": "rmbg-2-0",
    "category": "Image & video helpers",
    "description": "Official BRIA RMBG 2.0 background-removal model. Run it locally to cut a subject out of a photo.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as BRIA RMBG 2.0 license (bria-rmbg-2.0). Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/briaai/RMBG-2.0",
    "linkLabel": "Official model card"
  },
  {
    "name": "SAM 2",
    "slug": "sam-2",
    "category": "Image & video helpers",
    "description": "Official Meta Segment Anything 2 (Hiera Large) weights. Apache 2.0, for cutting out objects in images and video locally.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/facebook/sam2-hiera-large",
    "linkLabel": "Official model card"
  },
  {
    "name": "SeedVR2 7B",
    "slug": "seedvr2-7b",
    "category": "Image & video helpers",
    "description": "Official ByteDance-Seed SeedVR2-7B restoration / video-quality model. Apache 2.0, also listed in the ComfyUI catalog.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/ByteDance-Seed/SeedVR2-7B",
    "linkLabel": "Official model card"
  },
  {
    "name": "SwinIR",
    "slug": "swinir",
    "category": "Image & video helpers",
    "description": "Official SwinIR image restoration and super-resolution models (Jingyun Liang et al.). Apache 2.0.",
    "free": "Free and open source (Apache 2.0). Run it on your own computer. No card and no usage fee. You need enough RAM or VRAM for the model you pick.",
    "url": "https://github.com/JingyunLiang/SwinIR",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "CogVideoX-2B",
    "slug": "cogvideox-2b",
    "category": "Video models",
    "description": "Official CogVideoX 2B text-to-video model (now under zai-org on Hugging Face). Apache 2.0 weights.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/zai-org/CogVideoX-2b",
    "linkLabel": "Official model card"
  },
  {
    "name": "CogVideoX-5B",
    "slug": "cogvideox-5b",
    "category": "Video models",
    "description": "Official CogVideoX 5B model. The official license allows free academic research use; commercial use needs a license through the form named on the official card.",
    "free": "Free to download from the official Hugging Face card. The CogVideoX License on that card allows free use for academic research. Commercial use requires registering for a commercial license through the official form linked from the card.",
    "url": "https://huggingface.co/zai-org/CogVideoX-5b",
    "linkLabel": "Official model card"
  },
  {
    "name": "HunyuanVideo",
    "slug": "hunyuanvideo",
    "category": "Video models",
    "description": "The original official Tencent HunyuanVideo model, still published on Hugging Face.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Tencent Hunyuan Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/tencent/HunyuanVideo",
    "linkLabel": "Official model card"
  },
  {
    "name": "HunyuanVideo 1.5",
    "slug": "hunyuanvideo-1-5",
    "category": "Video models",
    "description": "Official Tencent HunyuanVideo 1.5 weights for local text-to-video. Check the community license on the card, including any regional limits.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as Tencent Hunyuan Community License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/tencent/HunyuanVideo-1.5",
    "linkLabel": "Official model card"
  },
  {
    "name": "LTX-2",
    "slug": "ltx-2",
    "category": "Video models",
    "description": "Official Lightricks LTX-2 video model, the first of the LTX-2 line, with weights on Hugging Face.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as LTX-2 Community License Agreement. That agreement includes revenue and commercial limits stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/Lightricks/LTX-2",
    "linkLabel": "Official model card"
  },
  {
    "name": "LTX-2.3",
    "slug": "ltx-2-3",
    "category": "Video models",
    "description": "Official Lightricks LTX-2.3 video model, a prior 2.x release still published on Hugging Face.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as LTX-2 Community License Agreement. That agreement includes revenue and commercial limits stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/Lightricks/LTX-2.3",
    "linkLabel": "Official model card"
  },
  {
    "name": "LTX-2.5",
    "slug": "ltx-2-5",
    "category": "Video models",
    "description": "Lightricks' official LTX-2.5 video (and audio) model. Current LTX generation, with ComfyUI templates on the official catalog.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as LTX-2.x Community License Agreement. That agreement includes revenue and commercial limits stated on the official card. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/Lightricks/LTX-2.5",
    "linkLabel": "Official model card"
  },
  {
    "name": "MiniMax H3",
    "slug": "minimax-h3",
    "category": "Video models",
    "description": "Official MiniMax H3 video (and audio) model, also listed in the ComfyUI open-weights catalog.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as MiniMax H3 Community License Agreement. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/MiniMaxAI/MiniMax-H3",
    "linkLabel": "Official model card"
  },
  {
    "name": "Mochi 1",
    "slug": "mochi-1",
    "category": "Video models",
    "description": "Official Genmo Mochi 1 preview video model. Apache 2.0 weights for local text-to-video.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/genmo/mochi-1-preview",
    "linkLabel": "Official model card"
  },
  {
    "name": "NVIDIA Cosmos 1.0 7B",
    "slug": "nvidia-cosmos-1-0-7b",
    "category": "Video models",
    "description": "Official NVIDIA Cosmos 1.0 Diffusion 7B Text2World model, for generating world/video sequences locally.",
    "free": "Free to download and run locally after you follow the official Hugging Face card. The card names the license as NVIDIA Open Model License. Read the current license text on that card before any commercial use.",
    "url": "https://huggingface.co/nvidia/Cosmos-1.0-Diffusion-7B-Text2World",
    "linkLabel": "Official model card"
  },
  {
    "name": "Open-Sora",
    "slug": "open-sora",
    "category": "Video models",
    "description": "Official Open-Sora video generation project from HPC-AI Tech. Apache 2.0 code and weights aimed at open local video production.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://github.com/hpcaitech/Open-Sora",
    "linkLabel": "Official GitHub"
  },
  {
    "name": "Open-Sora v2",
    "slug": "open-sora-v2",
    "category": "Video models",
    "description": "Official Open-Sora v2 weights from HPC-AI Tech, Apache 2.0, on Hugging Face.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/hpcai-tech/Open-Sora-v2",
    "linkLabel": "Official model card"
  },
  {
    "name": "SkyReels V1",
    "slug": "skyreels-v1",
    "category": "Video models",
    "description": "Official Skywork SkyReels-V1 Hunyuan T2V model. Apache 2.0 weights for local text-to-video.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Skywork/SkyReels-V1-Hunyuan-T2V",
    "linkLabel": "Official model card"
  },
  {
    "name": "Wan 2.1 I2V 14B 720P",
    "slug": "wan-2-1-i2v-14b-720p",
    "category": "Video models",
    "description": "Official Wan 2.1 14B image-to-video model (720p) from Wan-AI. Apache 2.0.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Wan-AI/Wan2.1-I2V-14B-720P",
    "linkLabel": "Official model card"
  },
  {
    "name": "Wan 2.1 T2V 1.3B",
    "slug": "wan-2-1-t2v-1-3b",
    "category": "Video models",
    "description": "The small official Wan 2.1 text-to-video model (1.3B). Apache 2.0, easier to fit on a modest GPU.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B",
    "linkLabel": "Official model card"
  },
  {
    "name": "Wan 2.1 T2V 14B",
    "slug": "wan-2-1-t2v-14b",
    "category": "Video models",
    "description": "Official Wan 2.1 14B text-to-video model from Wan-AI. Apache 2.0, still widely used locally.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Wan-AI/Wan2.1-T2V-14B",
    "linkLabel": "Official model card"
  },
  {
    "name": "Wan 2.2 I2V A14B",
    "slug": "wan-2-2-i2v-a14b",
    "category": "Video models",
    "description": "Official Wan 2.2 image-to-video MoE model. Apache 2.0 weights from Wan-AI.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B",
    "linkLabel": "Official model card"
  },
  {
    "name": "Wan 2.2 T2V A14B",
    "slug": "wan-2-2-t2v-a14b",
    "category": "Video models",
    "description": "Official Wan 2.2 text-to-video MoE model (14B active). Apache 2.0; needs much more memory than the 5B variant.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B",
    "linkLabel": "Official model card"
  },
  {
    "name": "Wan 2.2 TI2V 5B",
    "slug": "wan-2-2-ti2v-5b",
    "category": "Video models",
    "description": "The compact official Wan 2.2 text-and-image-to-video model (5B). Apache 2.0, the usual starting point for local Wan video on a consumer GPU.",
    "free": "The official weights are free to download (Apache 2.0). You run them locally, so there is no per-image fee or card. Accept any Hugging Face gate if the card asks, then follow the license text on that card.",
    "url": "https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B",
    "linkLabel": "Official model card"
  }
];

export async function loadAICreativeTools(): Promise<AICreativeTool[]> {
  return DIRECTORY;
}
