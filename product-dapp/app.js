// -- 1. CONNECTION INFO --
const contractAddress = "0x862fAbAdFBe83435c86E2ce7B654072e37b38475"; 
const contractABI = [
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_productID",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_details",
				"type": "string"
			}
		],
		"name": "addRefurbishment",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_productID",
				"type": "string"
			}
		],
		"name": "registerProduct",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_productID",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "_newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_productID",
				"type": "string"
			}
		],
		"name": "getHistory",
		"outputs": [
			{
				"internalType": "string[]",
				"name": "",
				"type": "string[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"name": "products",
		"outputs": [
			{
				"internalType": "address",
				"name": "currentOwner",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "isRegistered",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]; 

// -- 2. GLOBAL VARIABLES --
let provider;
let signer;
let contract;

// -- 3. HTML ELEMENT REFERENCES --
const connectWalletBtn = document.getElementById('connectWalletBtn');
const statusEl = document.getElementById('status');
const historyResultEl = document.getElementById('historyResult');

// -- 4. EVENT LISTENERS --
connectWalletBtn.addEventListener('click', connectWallet); 
document.getElementById('registerBtn').addEventListener('click', registerProduct);
document.getElementById('refurbishBtn').addEventListener('click', addRefurbishment);
document.getElementById('transferBtn').addEventListener('click', transferOwnership);
document.getElementById('historyBtn').addEventListener('click', getHistory);


// -- 5. FUNCTIONS --
async function connectWallet() {
    console.log("Connect Wallet button was clicked!"); // Debugging line
    if (typeof window.ethereum === 'undefined') {
        return alert("MetaMask is not installed!");
    }

    try {
        provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = await provider.getSigner();
        contract = new ethers.Contract(contractAddress, contractABI, signer);
        
        const walletAddress = await signer.getAddress();
        statusEl.innerHTML = `Connected: ${walletAddress.substring(0, 6)}...${walletAddress.substring(38)}`;
        statusEl.className = 'status-badge connected';
        connectWalletBtn.innerText = "Wallet Connected";
    } catch (error) {
        console.error("Failed to connect wallet:", error);
        alert("Wallet connection failed. See console for details.");
    }
}

async function registerProduct() {
    if (!contract) return alert("Please connect your wallet first.");
    const productId = document.getElementById('registerId').value;
    if (!productId) return alert("Please enter a Product ID.");
    
    try {
        const tx = await contract.registerProduct(productId);
        alert("Transaction sent... waiting for confirmation.");
        await tx.wait();
        alert("Product registered successfully!");
    } catch (error) {
        console.error("Registration failed:", error);
        alert("Registration failed. See console for details.");
    }
}

async function addRefurbishment() {
    if (!contract) return alert("Please connect your wallet first.");
    const productId = document.getElementById('refurbishId').value;
    const details = document.getElementById('refurbishDetails').value;
    if (!productId || !details) return alert("Please fill in all fields.");
    
    try {
        const tx = await contract.addRefurbishment(productId, details);
        alert("Transaction sent... waiting for confirmation.");
        await tx.wait();
        alert("Refurbishment record added!");
    } catch (error) {
        console.error("Failed to add record:", error);
        alert("Failed to add record. See console for details.");
    }
}

async function transferOwnership() {
    if (!contract) return alert("Please connect your wallet first.");
    const productId = document.getElementById('transferId').value;
    const newOwner = document.getElementById('transferOwner').value;
    if (!productId || !newOwner) return alert("Please fill in all fields.");

    try {
        const tx = await contract.transferOwnership(productId, newOwner);
        alert("Transaction sent... waiting for confirmation.");
        await tx.wait();
        alert("Ownership transferred successfully!");
    } catch (error) {
        console.error("Transfer failed:", error);
        alert("Transfer failed. See console for details.");
    }
}

async function getHistory() {
    if (!contract) return alert("Please connect your wallet first.");
    const productId = document.getElementById('historyId').value;
    if (!productId) return alert("Please enter a Product ID.");
    
    try {
        const history = await contract.getHistory(productId);
        historyResultEl.innerText = history.join('\n'); 
    } catch (error) {
        console.error("Failed to get history:", error);
        historyResultEl.innerText = "Error fetching history.";
    }
}