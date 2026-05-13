#!/usr/bin/env python
import os
import shlex
os.system("apt-get install figlet")
os.system("clear")
def menu():
	try:
		while True:
			os.system("figlet Word List Maker")
			print(""" 
WORD LIST MAKER
			""")
			mink = input("Enter min character: ")
			maxk = input("Enter max character: ")
			chara = input("Enter character: ")
			savep = input("Enter save path: ")
			
			safe_chara = shlex.quote(chara)
			safe_path = shlex.quote(savep)
			
			command = f"crunch {mink} {maxk} {safe_chara} -o {safe_path}"
			print(f"Running: {command}")
			os.system(command)
			
			print("Success! File saved to:", {savep})
			break
	except KeyboardInterrupt:
		print(" Exiting...")
if __name__ == "__main__":
	menu()
