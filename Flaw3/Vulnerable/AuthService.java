import java.security.MessageDigest;

public class AuthService {

    // VULNERABILITY: MD5 is a fast hashing algorithm, not suitable for password hashing
    public static String hashPassword(String password)
            throws Exception {

        MessageDigest md = MessageDigest.getInstance("MD5");

        byte[] digest = md.digest(
            password.getBytes("UTF-8")
        );

        StringBuilder hex = new StringBuilder();

        for (byte b : digest) {
            hex.append(String.format("%02x", b));
        }

        return hex.toString();
    }
}
