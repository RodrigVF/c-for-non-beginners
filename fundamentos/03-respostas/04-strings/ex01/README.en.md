# Answer — strings/ex01: ft_strcmp

## Solution

```c
int	ft_strcmp(char *s1, char *s2)
{
	int	i;

	i = 0;
	while (s1[i] != '\0' && s1[i] == s2[i])
		i++;
	return ((unsigned char)s1[i] - (unsigned char)s2[i]);
}
```

File: [`ft_strcmp.c`](ft_strcmp.c)

## Reasoning

1. It moves forward while the characters are equal **and** `s1` hasn't ended.
2. No need to test whether `s2` has ended: if `s2[i]` is `'\0'` and `s1[i]` isn't, they already differ and the loop stops.
3. When it stops, the difference between the current characters says which is "greater".

```
"abc" vs "abd"         "abc" vs "ab"
  a = a  → moves on        a = a → moves on
  b = b  → moves on        b = b → moves on
  c ≠ d  → stops          c ≠ \0 → stops
  'c' - 'd' = -1         'c' - 0 = 99  (positive)
```

4. **Why `unsigned char`?** On x86 Linux, `char` is signed: the byte `0x80` is `-128`. The standard `strcmp` compares as `unsigned char` (`0x80` = `128`, greater than `'a'`). Without the cast, test case 9 (`"\200"` against `"a"`) gives the wrong sign.

## Common mistakes

- Returning only `-1`, `0` or `1`: by the specification (`man 3 strcmp`) only the sign matters, and this repository's test compares only the **sign**. But you can't know in advance how a checker will compare; returning the difference, as the original function usually does, is the safest choice.
- The condition `s1[i] && s2[i] && s1[i] == s2[i]`: it works, it's just redundant.
- Comparing pointers (`s1 == s2`): compares addresses, not contents.

## Edge cases

- `""` vs `""` → 0; `""` vs `"a"` → negative; `"a"` vs `""` → positive.
- Prefix: `"ab"` vs `"abc"` → negative.

## How to test

```bash
./run.sh ft_strcmp
```
