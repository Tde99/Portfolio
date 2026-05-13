```
  _____ ___ ____  _______        _    _     _       
 |  ___|_ _|  _ \| ____\ \      / \  | |   | |      
 | |_   | || |_) |  _|  \ \    / _ \ | |   | |      
 |  _|  | ||  _ <| |___  \ \  / ___ \| |___| |___   
 |_|   |___|_| \_\_____|  \_\/_/   \_\_____|_____|  
                                                    
  ____  _____ _____ _____ ____ _____ ___  ____  
 |  _ \| ____|_   _| ____/ ___|_   _/ _ \|  _ \ 
 | | | |  _|   | | |  _|| |     | || | | | |_) |
 | |_| | |___  | | | |__| |___  | || |_| |  _ < 
 |____/|_____| |_| |_____\____| |_| \___/|_| \_\
```
FIREWALL-DETECTOR
An efficient Python automation wrapper for 'Wafw00f'. This tool is designed 
to help penetration testers and security researchers identify the presence of 
Web Application Firewalls (WAF) protecting a target website, providing 
essential intelligence before starting a security audit.

**Features**
* **Comprehensive Detection:** Identifies over 100 different WAF solutions (Cloudflare, Akamai, AWS WAF, etc.).
* **Interactive Loop:** Allows multiple site scans in a single session without restarting the script.
* **Automated Visuals:** Features a professional ASCII header using 'figlet'.
* **Simple Interface:** Streamlines complex command-line arguments into a single user input.

**Prerequisites**
The following tools are required for the script to function correctly:
* Python 3.x
* Wafw00f: The core detection engine (Must be installed).
* Figlet: (The script attempts to install this automatically via apt).

**Installation**

Clone the repository:
   * git clone https://github.com/Tde99/Firewall-Detector.git

Navigate to the directory:
   * cd Firewall-Detector

Make the script executable:
   * chmod +x firewall_detector.py

**Usage**
To ensure the script can install dependencies and run network scans, execute with sudo:

sudo python3 firewall_detector.py

**Workflow:**
1. **Target Input:** Provide the URL or IP address of the target website (e.g., example.com).
2. **Analysis:** The tool sends a series of probes to the target and analyzes the HTTP responses.
3. **Identification:** If a firewall is present, the script displays the exact vendor and type.
4. **Retry/Exit:** Choose to scan another target or close the application.

**Important Notes:**
* **Root Privileges:** Required for the initial `apt-get install figlet` command.
* **Ethics:** Only scan domains you have explicit permission to test.
* **Accuracy:** For best results, ensure your network connection is stable as WAF detection relies on response patterns.
