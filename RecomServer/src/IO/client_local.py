import sys
import ipaddress
# import the socket library
import socket

# make sure that 3 args are exist
if(len(sys.argv) != 3):
    print("Usage: python client.py <server_ip> <port>")
    sys.exit(1)

# make sure that the second arg is a valid IP address, third arg is valid port
try:
    # dest_ip = str(sys.argv[1])
    dest_ip = str(ipaddress.ip_address(sys.argv[1]))
    dest_port = int(sys.argv[2])
except ValueError:
    sys.exit(1)


if not (0 <= dest_port <= 65535):
    print("Invalid port number")
    sys.exit(1)


# create new socket with IPv4 and tcp protocol
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

# Connect to the server
try:
    # ask the server for a socket
    s.connect((dest_ip, dest_port))
    print(f"Connected to server at {dest_ip}:{dest_port}")
    # take the message from the client
    msg = input()
    if msg == "":
        msg = " "
except Exception as e:
    print(f"Error connecting to server: {e}")
    sys.exit(1)

# the app keeps running
while True:

    # send the message to the server
    s.send(bytes(msg, 'utf-8'))
    # get the answer back
    data = s.recv(4096)
    # print the data that recived
    print(data.decode('utf-8'), end = '')
    # take another message from the client
    msg = input()
    if msg == "":
        msg = " "
