import java.util.Scanner;
public class Main {
    public static int encrypt(int number) {
        int[] digits = new int[4];
        for (int i = 3; i >= 0; i--) {
            digits[i] = number % 10;
            number /= 10;
        }
        for (int i = 0; i < 4; i++) {
            digits[i] = (digits[i] + 5) % 10;
        }
        int temp = digits[0];
        digits[0] = digits[2];
        digits[2] = temp;
        temp = digits[1];
        digits[1] = digits[3];
        digits[3] = temp;
        int encryptedNumber = 0;
        for (int i = 0; i < 4; i++) {
            encryptedNumber = encryptedNumber * 10 + digits[i];
        }

        return encryptedNumber;
    }
    public static void processInput(String input) {
        try {
            int number = Integer.parseInt(input);
            if (number < 0) {
                System.out.println("Enter positive 4-digit integer");
                return;
            }

            if (input.length() < 4) {
                System.out.println("Provided input is less than 4, enter four digit integers");
                return;
            } else if (input.length() > 4) {
                System.out.println("Provided input is more than 4, enter four digit integers");
                return;
            }
            int encrypted = encrypt(number);
            System.out.println(encrypted);

        } catch (NumberFormatException e) {
            System.out.println("Enter only integer value");
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();
        processInput(input);
}
}