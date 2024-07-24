function aliases(name) {
  var tokens = name
    .replace(/[,"']/, "")
    .split(/\s/)
    .map((t) => t.trim())
    .filter(Boolean);

  return tokens.length > 1
    ? [tokens, [tokens[tokens.length - 1], ...tokens.slice(0, -1)]].map((a) =>
        a.join(" ")
      )
    : tokens;
}

module.exports = aliases;
