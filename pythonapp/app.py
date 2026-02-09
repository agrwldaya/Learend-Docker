# filename: names_storage.py

# Step 1: Take name input
name = input("Enter your name: ")

# Step 2: Store the name in a file (append mode)
with open("names.txt", "a") as file:
    file.write(name + "\n")

# Step 3: Ask user if they want to see all names
show = input("Do you want to see all names so far? (y/n): ").strip().lower()

# Step 4: If yes, display all names
if show == "y":
    print("\nList of all names so far:")
    with open("names.txt", "r") as file:
        for line in file:
            print(line.strip())
else:
    print("Okay, not showing names.")
