public class MainDemo {

    public static void main(String[] args) {

        // Demonstration 1: Secure Password Hashing
        System.out.println("=== SECURE: BCRYPT PASSWORD HASHING ===");

        String password = "FinCore123";

        String hash1 = AuthService.hashPassword(password);
        String hash2 = AuthService.hashPassword(password);

        System.out.println("Password 1 Hash: " + hash1);
        System.out.println("Password 2 Hash: " + hash2);

        System.out.println("Different hashes for same password: "
                + !hash1.equals(hash2));

        System.out.println("Correct password verification: "
                + AuthService.verifyPassword(password, hash1));

        System.out.println("Wrong password verification: "
                + AuthService.verifyPassword("WrongPassword", hash1));


        // Demonstration 2: Secure PIN Generation
        System.out.println("\n=== SECURE: SECURE PIN GENERATION ===");

        String pin1 = PINGenerator.generatePIN();
        String pin2 = PINGenerator.generatePIN();

        System.out.println("PIN 1: " + pin1);
        System.out.println("PIN 2: " + pin2);

        System.out.println("PINs are different: "
                + !pin1.equals(pin2));
    }
}
