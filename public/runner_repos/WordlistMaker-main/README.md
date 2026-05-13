```
__        _____  ____  ____    _     ___ ____ _____ 
 \ \      / / _ \|  _ \|  _ \  | |   |_ _/ ___|_   _|
  \ \ /\ / / | | | |_) | | | | | |    | |\___ \ | |  
   \ V  V /| |_| |  _ <| |_| | | |___ | | ___) || |  
    \_/\_/  \___/|_| \_\____/  |_____|___|____/ |_|  
                                                     
  __  __   _   _  _______ ____  
 |  \/  | / \ | |/ / ____|  _ \ 
 | |\/| |/ _ \| ' /|  _| | |_) |
 | |  | / ___ \ . \| |___|  _ < 
 |_|  |/_/   \_\_|\_\_____|_| \_\
```
WORD-LIST-MAKER
A practical Python automation tool that acts as a frontend for the 'Crunch' 
utility. It allows users to generate custom wordlists for security testing 
by specifying character lengths, character sets, and output paths through 
an intuitive command-line interface.

**Features**
* **Custom Lengths:** Define the minimum and maximum character length for generated words.
* **Character Set Selection:** Pass custom strings (letters, numbers, symbols) to build your list.
* **Security Focused:** Uses `shlex` to safely handle input characters and paths.
* **Automated Output:** Directly saves the generated wordlist to your specified directory.
* **Visual Header:** Integrated 'figlet' support for a professional terminal look.

**Prerequisites**
The following tools are required for the script to function:
* Python 3.x
* Crunch: The password cracker's best friend (Must be installed).
* Figlet: (The script attempts to install this automatically via apt).

**Installation**

Clone the repository:
   * git clone https://github.com/Tde99/Wordlist-Maker.git

Navigate to the directory:
   * cd Wordlist-Maker

Make the script executable:
   * chmod +x wordlist_maker.py

**Usage**
Since the script handles package installation and file writing in system paths, run with sudo:

sudo python3 wordlist_maker.py

**Input Parameters:**
1. Min Character: The starting length of the strings.
2. Max Character: The maximum length of the strings.
3. Character: The set of characters to use (e.g., "abc123").
4. Save Path: The filename or full path (e.g., "passlist.txt").

**Important Notes:**
* **Storage Space:** Generating wordlists with large max lengths can take up significant disk space.
* **Crunch Installation:** If not present, run `sudo apt install crunch` before using.
* **Ethics:** This tool is intended for legal security audits and educational research only.
