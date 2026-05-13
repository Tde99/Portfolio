#!/usr/bin/env python
import os
os.system("apt-get install figlet")
os.system("clear")
def menu():
	try:
		while True:
			os.system("figlet Firewall Detector")
			print(""" 
FIREWALL DETECTOR
			""")
			targetip = input("Enter target site name: ")
			os.system("wafw00f " + targetip)
			choice = input("Do you want to make new search (Y/n): ").lower()
			if choice != "y":
				print(" Exiting.... ")
				break
	except KeyboardInterrupt:
		print(" Exiting....")
if __name__ == "__main__":
	menu()
