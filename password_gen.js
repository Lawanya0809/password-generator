function generatePassword(length, uppercase, lowercase, numbers, symbols) {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let characterPool = '';
    let password = '';
    characterPool += uppercase ? uppercaseChars : '';
    characterPool += lowercase ? lowercaseChars : '';
    characterPool += numbers ? numberChars : '';
    characterPool += symbols ? symbolChars : '';
    if (length <=10||length>=25) {
        throw new Error("Password length must be between 10 and 25 characters");
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characterPool.length);
        password += characterPool[randomIndex];
    }
    return password;
}

const pswrdlength=12;
const uppercase=true;
const lowercase=true;
const numbers=true;
const symbols=true;

const generatedPassword = generatePassword(pswrdlength, uppercase, lowercase, numbers, symbols);
console.log("Generated Password:", generatedPassword);
