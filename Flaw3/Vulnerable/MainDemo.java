
public class MainDemo {

    public static void main(String[] args) throws Exception {

        // Demonstration 1: MD5 Password Hashing
        System.out.println("=== FLAW 3: WEAK PASSWORD HASHING ===");

        String password1 = "FinCore123";
        String password2 = "FinCore123";

        String hash1 = AuthService.hashPassword(password1);
        String hash2 = AuthService.hashPassword(password2);

        System.out.println("Password 1 Hash: " + hash1);
        System.out.println("Password 2 Hash: " + hash2);

        System.out.println("Same password produces same hash: "
                + hash1.equals(hash2));


        // Demonstration 2: Predictable PIN Generation
        System.out.println("\n=== FLAW 3: PREDICTABLE PIN GENERATION ===");

        long knownSeed = 12345L;

        String pin1 = PINGenerator.generatePredictablePIN(knownSeed);
        String pin2 = PINGenerator.generatePredictablePIN(knownSeed);

        System.out.println("PIN 1: " + pin1);
        System.out.println("PIN 2: " + pin2);

        System.out.println("Same seed produces same PIN: "
                + pin1.equals(pin2));
    }
}
