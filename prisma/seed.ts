import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const PROBLEMS = [
  {
    title: "Two Sum",
    difficulty: "EASY" as const,
    tags: ["Array", "Hash Map"],
    description:
      "Given an array of integers nums and an integer target, return the zero-based indices of the two numbers such that they add up to target.\n\nEach input has exactly one solution, and you may not use the same element twice. Print the two indices separated by a space.",
    constraints:
      "• 2 <= nums.length <= 10^4\n• -10^9 <= nums[i] <= 10^9\n• -10^9 <= target <= 10^9",
    hints:
      "Store each seen value and its index in a Map. For each element, check whether (target - nums[i]) already exists.",
    editorial:
      "Iterate once while storing visited values in a Hash Map (value -> index). Checking for the complement (target - nums[i]) takes O(1) average time, giving O(n) time and O(n) space.",
    example: {
      JAVASCRIPT: {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "0 1",
        explanation: "nums[0] + nums[1] == 9, so return 0 and 1.",
      },
      PYTHON: {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "0 1",
        explanation: "nums[0] + nums[1] == 9, so return 0 and 1.",
      },
      JAVA: {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "0 1",
        explanation: "nums[0] + nums[1] == 9, so return 0 and 1.",
      },
    },
    testCases: [
      { input: "2 7 11 15\n9", output: "0 1" },
      { input: "3 2 4\n6", output: "1 2" },
      { input: "3 3\n6", output: "0 1" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const nums = lines[0].trim().split(/\\s+/).map(Number);
const target = Number(lines[1].trim());

function twoSum(nums, target) {
  // Write your code here
  return [];
}

console.log(twoSum(nums, target).join(" "));`,
      PYTHON: `import sys

lines = sys.stdin.read().strip().splitlines()
nums = list(map(int, lines[0].split()))
target = int(lines[1].strip())

def two_sum(nums, target):
    # Write your code here
    return []

res = two_sum(nums, target)
print(res[0], res[1])`,
      JAVA: `import java.util.*;

public class Main {
    public static int[] twoSum(int[] nums, int target) {
        // Write your code here
        return new int[]{};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        int target = Integer.parseInt(sc.nextLine().trim());
        int[] res = twoSum(nums, target);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const nums = lines[0].trim().split(/\\s+/).map(Number);
const target = Number(lines[1].trim());

function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (seen.has(diff)) return [seen.get(diff), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log(twoSum(nums, target).join(" "));`,
      PYTHON: `import sys

lines = sys.stdin.read().strip().splitlines()
nums = list(map(int, lines[0].split()))
target = int(lines[1].strip())

def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []

res = two_sum(nums, target)
print(res[0], res[1])`,
      JAVA: `import java.util.*;

public class Main {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (seen.containsKey(diff)) return new int[]{seen.get(diff), i};
            seen.put(nums[i], i);
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        int target = Integer.parseInt(sc.nextLine().trim());
        int[] res = twoSum(nums, target);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    },
  },
  {
    title: "Valid Anagram",
    difficulty: "EASY" as const,
    tags: ["String", "Hash Map"],
    description:
      "Given two strings s and t, return true if t is an anagram of s, and false otherwise.\n\nAn anagram is formed by rearranging all the letters of another word using each original letter exactly once. Print true or false.",
    constraints:
      "• 1 <= s.length, t.length <= 5 * 10^4\n• s and t consist of lowercase English letters.",
    hints:
      "If the lengths differ, return false immediately. Otherwise count character frequencies of s and decrement them using t.",
    editorial:
      "Using a frequency map avoids the O(n log n) sorting cost. Increment counts for characters in s and decrement for characters in t. If any character count drops below zero, return false. Runs in O(n) time and O(1) space for fixed lowercase alphabet.",
    example: {
      JAVASCRIPT: {
        input: 's = "anagram", t = "nagaram"',
        output: "true",
        explanation:
          "Both strings contain the exact same characters with identical frequencies.",
      },
      PYTHON: {
        input: 's = "anagram", t = "nagaram"',
        output: "true",
        explanation:
          "Both strings contain the exact same characters with identical frequencies.",
      },
      JAVA: {
        input: 's = "anagram", t = "nagaram"',
        output: "true",
        explanation:
          "Both strings contain the exact same characters with identical frequencies.",
      },
    },
    testCases: [
      { input: "anagram\nnagaram", output: "true" },
      { input: "rat\ncar", output: "false" },
      { input: "listen\nsilent", output: "true" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const [s, t] = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);

function isAnagram(s, t) {
  // Write your code here
  return false;
}

console.log(isAnagram(s.trim(), t.trim()) ? "true" : "false");`,
      PYTHON: `import sys

s, t = sys.stdin.read().strip().splitlines()

def is_anagram(s, t):
    # Write your code here
    return False

print("true" if is_anagram(s.strip(), t.strip()) else "false")`,
      JAVA: `import java.util.*;

public class Main {
    public static boolean isAnagram(String s, String t) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        String t = sc.nextLine().trim();
        System.out.println(isAnagram(s, t) ? "true" : "false");
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const [s, t] = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);

function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;
  for (const ch of t) {
    if (!count[ch]) return false;
    count[ch] -= 1;
  }
  return true;
}

console.log(isAnagram(s.trim(), t.trim()) ? "true" : "false");`,
      PYTHON: `import sys

s, t = sys.stdin.read().strip().splitlines()

def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for ch in t:
        if count.get(ch, 0) == 0:
            return False
        count[ch] -= 1
    return True

print("true" if is_anagram(s.strip(), t.strip()) else "false")`,
      JAVA: `import java.util.*;

public class Main {
    public static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int c : freq) if (c != 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        String t = sc.nextLine().trim();
        System.out.println(isAnagram(s, t) ? "true" : "false");
    }
}`,
    },
  },
  {
    title: "Valid Parentheses",
    difficulty: "EASY" as const,
    tags: ["String", "Stack"],
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nOpen brackets must be closed by the same type of brackets in the correct order. Print true or false.",
    constraints:
      "• 1 <= s.length <= 10^4\n• s consists of parentheses only '()[]{}'.",
    hints:
      "Push every opening bracket onto a stack. On a closing bracket, check if the top of the stack is its matching opener.",
    editorial:
      "Use a stack to track open brackets. Whenever a closing bracket appears, pop the stack and verify it matches. The string is valid if no mismatch happens and the stack is empty at the end. Time: O(n), Space: O(n).",
    example: {
      JAVASCRIPT: {
        input: 's = "()[]{}"',
        output: "true",
        explanation:
          "Every opening bracket is closed by the matching bracket in order.",
      },
      PYTHON: {
        input: 's = "()[]{}"',
        output: "true",
        explanation:
          "Every opening bracket is closed by the matching bracket in order.",
      },
      JAVA: {
        input: 's = "()[]{}"',
        output: "true",
        explanation:
          "Every opening bracket is closed by the matching bracket in order.",
      },
    },
    testCases: [
      { input: "()", output: "true" },
      { input: "()[]{}", output: "true" },
      { input: "(]", output: "false" },
      { input: "({[]})", output: "true" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const s = fs.readFileSync(0, "utf8").trim();

function isValid(s) {
  // Write your code here
  return false;
}

console.log(isValid(s) ? "true" : "false");`,
      PYTHON: `import sys

s = sys.stdin.read().strip()

def is_valid(s):
    # Write your code here
    return False

print("true" if is_valid(s) else "false")`,
      JAVA: `import java.util.*;

public class Main {
    public static boolean isValid(String s) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        System.out.println(isValid(s) ? "true" : "false");
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const s = fs.readFileSync(0, "utf8").trim();

function isValid(s) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}

console.log(isValid(s) ? "true" : "false");`,
      PYTHON: `import sys

s = sys.stdin.read().strip()

def is_valid(s):
    stack = []
    pairs = {")": "(", "]": "[", "}": "{"}
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs.get(ch):
            return False
    return len(stack) == 0

print("true" if is_valid(s) else "false")`,
      JAVA: `import java.util.*;

public class Main {
    public static boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : s.toCharArray()) {
            if (ch == '(') stack.push(')');
            else if (ch == '[') stack.push(']');
            else if (ch == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != ch) return false;
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        System.out.println(isValid(s) ? "true" : "false");
    }
}`,
    },
  },
  {
    title: "Move Zeroes",
    difficulty: "EASY" as const,
    tags: ["Array", "Two Pointers"],
    description:
      "Given an integer array nums, move all 0s to the end of it while maintaining the relative order of the non-zero elements.\n\nModify the array in-place and print the resulting elements separated by a single space.",
    constraints: "• 1 <= nums.length <= 10^4\n• -2^31 <= nums[i] <= 2^31 - 1",
    hints:
      "Keep a write pointer pos starting at 0. Every time you encounter a non-zero number, place it at nums[pos] and increment pos.",
    editorial:
      "Using two pointers (pos for the next non-zero slot and i for scanning), move every non-zero element forward in order, then fill remaining positions from pos to n - 1 with 0. Runs in O(n) time and O(1) extra space.",
    example: {
      JAVASCRIPT: {
        input: "nums = [0, 1, 0, 3, 12]",
        output: "1 3 12 0 0",
        explanation:
          "Non-zero elements [1, 3, 12] keep their order and all zeroes move to the end.",
      },
      PYTHON: {
        input: "nums = [0, 1, 0, 3, 12]",
        output: "1 3 12 0 0",
        explanation:
          "Non-zero elements [1, 3, 12] keep their order and all zeroes move to the end.",
      },
      JAVA: {
        input: "nums = [0, 1, 0, 3, 12]",
        output: "1 3 12 0 0",
        explanation:
          "Non-zero elements [1, 3, 12] keep their order and all zeroes move to the end.",
      },
    },
    testCases: [
      { input: "0 1 0 3 12", output: "1 3 12 0 0" },
      { input: "0", output: "0" },
      { input: "4 0 5 0 0 1", output: "4 5 1 0 0 0" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function moveZeroes(nums) {
  // Write your code here
  return nums;
}

console.log(moveZeroes(nums).join(" "));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def move_zeroes(nums):
    # Write your code here
    return nums

print(" ".join(map(str, move_zeroes(nums))))`,
      JAVA: `import java.util.*;

public class Main {
    public static void moveZeroes(int[] nums) {
        // Write your code here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        moveZeroes(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < nums.length; i++) {
            if (i > 0) sb.append(" ");
            sb.append(nums[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function moveZeroes(nums) {
  let pos = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[pos] = nums[i];
      pos++;
    }
  }
  while (pos < nums.length) {
    nums[pos] = 0;
    pos++;
  }
  return nums;
}

console.log(moveZeroes(nums).join(" "));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def move_zeroes(nums):
    pos = 0
    for num in nums:
        if num != 0:
            nums[pos] = num
            pos += 1
    while pos < len(nums):
        nums[pos] = 0
        pos += 1
    return nums

print(" ".join(map(str, move_zeroes(nums))))`,
      JAVA: `import java.util.*;

public class Main {
    public static void moveZeroes(int[] nums) {
        int pos = 0;
        for (int num : nums) {
            if (num != 0) nums[pos++] = num;
        }
        while (pos < nums.length) nums[pos++] = 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        moveZeroes(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < nums.length; i++) {
            if (i > 0) sb.append(" ");
            sb.append(nums[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    },
  },
  {
    title: "Maximum Subarray",
    difficulty: "MEDIUM" as const,
    tags: ["Array", "Dynamic Programming"],
    description:
      "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    constraints: "• 1 <= nums.length <= 10^5\n• -10^4 <= nums[i] <= 10^4",
    hints:
      "Use Kadane's Algorithm: at each index, either extend the running subarray or start fresh at the current number.",
    editorial:
      "Maintain currentSum = max(nums[i], currentSum + nums[i]) and bestSum = max(bestSum, currentSum) in a single pass. Time: O(n), Space: O(1).",
    example: {
      JAVASCRIPT: {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The subarray [4, -1, 2, 1] has the largest sum 6.",
      },
      PYTHON: {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The subarray [4, -1, 2, 1] has the largest sum 6.",
      },
      JAVA: {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The subarray [4, -1, 2, 1] has the largest sum 6.",
      },
    },
    testCases: [
      { input: "-2 1 -3 4 -1 2 1 -5 4", output: "6" },
      { input: "1", output: "1" },
      { input: "5 4 -1 7 8", output: "23" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function maxSubArray(nums) {
  // Write your code here
  return 0;
}

console.log(maxSubArray(nums));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def max_sub_array(nums):
    # Write your code here
    return 0

print(max_sub_array(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxSubArray(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        System.out.println(maxSubArray(nums));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function maxSubArray(nums) {
  let cur = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}

console.log(maxSubArray(nums));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def max_sub_array(nums):
    cur = best = nums[0]
    for num in nums[1:]:
        cur = max(num, cur + num)
        best = max(best, cur)
    return best

print(max_sub_array(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxSubArray(int[] nums) {
        int cur = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        System.out.println(maxSubArray(nums));
    }
}`,
    },
  },
  {
    title: "Product of Array Except Self",
    difficulty: "MEDIUM" as const,
    tags: ["Array", "Prefix Sum"],
    description:
      "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].\n\nYou must write an algorithm that runs in O(n) time and without using the division operation. Print the resulting array values separated by a single space.",
    constraints:
      "• 2 <= nums.length <= 10^5\n• -30 <= nums[i] <= 30\n• The product of any prefix or suffix fits in a 32-bit integer.",
    hints:
      "For each index i, the answer is (product of elements to the left of i) * (product of elements to the right of i). Compute these in two passes.",
    editorial:
      "Pass 1 fills res[i] with the running product of all elements before index i. Pass 2 scans from right to left with a running suffix product and multiplies it into res[i]. Runs in O(n) time and O(1) extra space excluding the output array.",
    example: {
      JAVASCRIPT: {
        input: "nums = [1, 2, 3, 4]",
        output: "24 12 8 6",
        explanation: "Products except self are [2*3*4, 1*3*4, 1*2*4, 1*2*3].",
      },
      PYTHON: {
        input: "nums = [1, 2, 3, 4]",
        output: "24 12 8 6",
        explanation: "Products except self are [2*3*4, 1*3*4, 1*2*4, 1*2*3].",
      },
      JAVA: {
        input: "nums = [1, 2, 3, 4]",
        output: "24 12 8 6",
        explanation: "Products except self are [2*3*4, 1*3*4, 1*2*4, 1*2*3].",
      },
    },
    testCases: [
      { input: "1 2 3 4", output: "24 12 8 6" },
      { input: "-1 1 0 -3 3", output: "0 0 9 0 0" },
      { input: "2 3 4 5", output: "60 40 30 24" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function productExceptSelf(nums) {
  // Write your code here
  return [];
}

console.log(productExceptSelf(nums).map((v) => (v === 0 ? 0 : v)).join(" "));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def product_except_self(nums):
    # Write your code here
    return []

print(" ".join(map(str, product_except_self(nums))))`,
      JAVA: `import java.util.*;

public class Main {
    public static int[] productExceptSelf(int[] nums) {
        // Write your code here
        return new int[nums.length];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        int[] res = productExceptSelf(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) sb.append(" ");
            sb.append(res[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }
  return res;
}

console.log(productExceptSelf(nums).map((v) => (v === 0 ? 0 : v)).join(" "));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def product_except_self(nums):
    n = len(nums)
    res = [1] * n
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res

print(" ".join(map(str, product_except_self(nums))))`,
      JAVA: `import java.util.*;

public class Main {
    public static int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        int prefix = 1;
        for (int i = 0; i < n; i++) {
            res[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suffix;
            suffix *= nums[i];
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        int[] res = productExceptSelf(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) sb.append(" ");
            sb.append(res[i]);
        }
        System.out.println(sb.toString());
    }
}`,
    },
  },
  {
    title: "Longest Consecutive Sequence",
    difficulty: "MEDIUM" as const,
    tags: ["Array", "Hash Map"],
    description:
      "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.\n\nYou must write an algorithm that runs in O(n) time.",
    constraints: "• 0 <= nums.length <= 10^5\n• -10^9 <= nums[i] <= 10^9",
    hints:
      "Put all numbers in a Set. A number is the start of a consecutive sequence only if (num - 1) is NOT in the Set.",
    editorial:
      "Insert all elements into a Hash Set for O(1) lookups. For each unique number, only walk forward (num + 1, num + 2, ...) when (num - 1) is absent from the set. Each element is visited at most twice, giving O(n) time and O(n) space.",
    example: {
      JAVASCRIPT: {
        input: "nums = [100, 4, 200, 1, 3, 2]",
        output: "4",
        explanation:
          "The longest consecutive sequence is [1, 2, 3, 4], which has length 4.",
      },
      PYTHON: {
        input: "nums = [100, 4, 200, 1, 3, 2]",
        output: "4",
        explanation:
          "The longest consecutive sequence is [1, 2, 3, 4], which has length 4.",
      },
      JAVA: {
        input: "nums = [100, 4, 200, 1, 3, 2]",
        output: "4",
        explanation:
          "The longest consecutive sequence is [1, 2, 3, 4], which has length 4.",
      },
    },
    testCases: [
      { input: "100 4 200 1 3 2", output: "4" },
      { input: "0 3 7 2 5 8 4 6 0 1", output: "9" },
      { input: "9 1 4 7 3 -1 0 5 8 -1 6", output: "7" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function longestConsecutive(nums) {
  // Write your code here
  return 0;
}

console.log(longestConsecutive(nums));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def longest_consecutive(nums):
    # Write your code here
    return 0

print(longest_consecutive(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int longestConsecutive(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        System.out.println(longestConsecutive(nums));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const num of set) {
    if (!set.has(num - 1)) {
      let cur = num;
      let len = 1;
      while (set.has(cur + 1)) {
        cur++;
        len++;
      }
      best = Math.max(best, len);
    }
  }
  return best;
}

console.log(longestConsecutive(nums));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def longest_consecutive(nums):
    num_set = set(nums)
    best = 0
    for num in num_set:
        if num - 1 not in num_set:
            cur = num
            length = 1
            while cur + 1 in num_set:
                cur += 1
                length += 1
            best = max(best, length)
    return best

print(longest_consecutive(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int num : nums) set.add(num);
        int best = 0;
        for (int num : set) {
            if (!set.contains(num - 1)) {
                int cur = num, len = 1;
                while (set.contains(cur + 1)) {
                    cur++;
                    len++;
                }
                best = Math.max(best, len);
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        System.out.println(longestConsecutive(nums));
    }
}`,
    },
  },
  {
    title: "First Missing Positive",
    difficulty: "HARD" as const,
    tags: ["Array", "Hash Map"],
    description:
      "Given an unsorted integer array nums, return the smallest positive integer that is not present in nums.\n\nTry to solve it in O(n) time (and O(1) extra space as a follow-up).",
    constraints: "• 1 <= nums.length <= 10^5\n• -2^31 <= nums[i] <= 2^31 - 1",
    hints:
      "The answer always lies in the range [1, n + 1]. Start with a Set for a clean O(n) solution, or place each value x (1 <= x <= n) at index x - 1 for O(1) space.",
    editorial:
      "Every positive integer x in [1, n] belongs at index x - 1. Swapping valid elements into their target positions takes O(n) total swaps. Afterward, the first index i where nums[i] != i + 1 gives the answer i + 1 (otherwise n + 1). Time: O(n), Space: O(1).",
    example: {
      JAVASCRIPT: {
        input: "nums = [3, 4, -1, 1]",
        output: "2",
        explanation:
          "1 is present in the array, so the smallest missing positive integer is 2.",
      },
      PYTHON: {
        input: "nums = [3, 4, -1, 1]",
        output: "2",
        explanation:
          "1 is present in the array, so the smallest missing positive integer is 2.",
      },
      JAVA: {
        input: "nums = [3, 4, -1, 1]",
        output: "2",
        explanation:
          "1 is present in the array, so the smallest missing positive integer is 2.",
      },
    },
    testCases: [
      { input: "1 2 0", output: "3" },
      { input: "3 4 -1 1", output: "2" },
      { input: "7 8 9 11 12", output: "1" },
    ],
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function firstMissingPositive(nums) {
  // Write your code here
  return 1;
}

console.log(firstMissingPositive(nums));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def first_missing_positive(nums):
    # Write your code here
    return 1

print(first_missing_positive(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int firstMissingPositive(int[] nums) {
        // Write your code here
        return 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        System.out.println(firstMissingPositive(nums));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");
const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const targetIdx = nums[i] - 1;
      [nums[i], nums[targetIdx]] = [nums[targetIdx], nums[i]];
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
}

console.log(firstMissingPositive(nums));`,
      PYTHON: `import sys

nums = list(map(int, sys.stdin.read().strip().split()))

def first_missing_positive(nums):
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            idx = nums[i] - 1
            nums[i], nums[idx] = nums[idx], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1

print(first_missing_positive(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int firstMissingPositive(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
                int idx = nums[i] - 1;
                int tmp = nums[i];
                nums[i] = nums[idx];
                nums[idx] = tmp;
            }
        }
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) return i + 1;
        }
        return n + 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        System.out.println(firstMissingPositive(nums));
    }
}`,
    },
  },
];

async function main() {
  const { prisma } = await import("../lib/db");

  const author =
    (await prisma.user.findFirst({ where: { role: "ADMIN" } })) ??
    (await prisma.user.findFirst());

  if (!author) {
    console.error("No user found in DB. Pehle app mein sign in karein.");
    process.exit(1);
  }

  let added = 0;
  let skipped = 0;

  for (const item of PROBLEMS) {
    const exists = await prisma.problem.findFirst({
      where: { title: item.title },
      select: { id: true },
    });

    if (exists) {
      skipped += 1;
      console.log(`Skipped (already exists): ${item.title}`);
      continue;
    }

    await prisma.problem.create({
      data: {
        ...item,
        userId: author.id,
      },
    });
    added += 1;
    console.log(`Added: ${item.title} (${item.difficulty})`);
  }

  console.log(`\nDone! Added: ${added}, Skipped: ${skipped}`);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
