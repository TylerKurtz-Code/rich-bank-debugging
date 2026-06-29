const accounts = [
	{id: 1, owner: "Alice", balance: 500},
	{id: 2, owner: "Bob", balance: 300}
];

function getAccountById (id)
{
	for (const account of accounts)
	{
		if (account.id === id)
		{
			return account;
		}
	}
}

function createAccount (newAccountId, newAccountOwner)
{
	if (!Number.isInteger(newAccountId) || newAccountId <= 0)
	{
		throw new Error("Invalid ID");
	}

	if (typeof newAccountOwner !== "string" || newAccountOwner.trim().length === 0)
	{
		throw new Error("Invalid owner");
	}

	if (getAccountById(newAccountId))
	{
		throw new Error("Account with this ID already exists");
	}

	accounts.push(
		{
			id: newAccountId,
			owner: newAccountOwner,
			balance: 0
		}
	);
}

function depositMoney (accountId, amount)
{
	const account = getAccountById(accountId);

	if (!account)
	{
		throw new Error("Account not found");
	}

	if (!Number.isFinite(amount) || amount <= 0)
	{
		throw new Error("Invalid deposit amount");
	}

	account.balance += amount;
}

function withdrawMoney (accountId, amount)
{
	const account = getAccountById(accountId);

	if (!account)
	{
		throw new Error("Account not found.");
	}

	if (!Number.isFinite(amount) || amount <= 0)
	{
		throw new Error("Invalid value for withdrawal amount: The amount must be a positive finite number.");
	}

	if (amount > account.balance)
	{
		throw new Error("Insufficient funds.");
	}

	account.balance -= amount;
}

function transferMoney (fromAccountId, toAccountId, amount)
{
	const fromAccount = getAccountById(fromAccountId);
	const toAccount = getAccountById(toAccountId);

	if (!fromAccount)
	{
		throw new Error("Source account not found.");
	}

	if (!toAccount)
	{
		throw new Error("Destination account not found.");
	}

	if (!Number.isFinite(amount) || amount <= 0)
	{
		throw new Error("Invalid value for transfer amount: The amount must be a positive finite number.");
	}

	if (amount > fromAccount.balance)
	{
		throw new Error("Insufficient funds.");
	}

	fromAccount.balance -= amount;
	toAccount.balance += amount;
}

function test(description, fn)
{
	try
	{
		const result = fn();
		console.log(description, "→ SUCCESS", result !== undefined ? result : "");
	}
	catch (error)
	{
		console.log(description, "→ ERROR:", error.message);
	}
}

test("getAccountById('1')", () => getAccountById("1"));

test("createAccount(1, 'Alice')", () => createAccount(1, "Alice"));
test("createAccount('3', 'Charlie')", () => createAccount("3", "Charlie"));
test("createAccount(-3, 'Charlie')", () => createAccount(-3, "Charlie"));
test("createAccount(3, ['Charlie'])", () => createAccount(3, ["Charlie"]));
test("createAccount(3, '')", () => createAccount(3, ""));
test("createAccount(3, '  ')", () => createAccount(3, "  "));

test("depositMoney(1, '300')", () => depositMoney(1, "300"));
test("depositMoney(1, -300)", () => depositMoney(1, -300));
test("depositMoney(1, 0)", () => depositMoney(1, 0));
test("depositMoney(1, Infinity)", () => depositMoney(1, Infinity));
test("depositMoney(4, 100)", () => depositMoney(4, 100));

test("withdrawMoney(1, -100)", () => withdrawMoney(1, -100));
test("withdrawMoney(1, 0)", () => withdrawMoney(1, 0));
test("withdrawMoney(1, 501)", () => withdrawMoney(1, 501));

test("transferMoney(1, 4, 100)", () => transferMoney(1, 4, 100));
test("transferMoney(1, 2, 501)", () => transferMoney(1, 2, 501));
test("transferMoney(1, 2, 100)", () => transferMoney(1, 2, 100));

console.log("\nFinal accounts:", accounts);