{buildNpmPackage}:
buildNpmPackage {
  pname = "prettier-plugin-slidev";
  version = "1.0.5";
  src = ./.;
  npmDepsHash = "sha256-n6Rd1ce5LQNpGW+Pm+eWSclao+aSLOQUhCOjkD0C3rk=";
  dontNpmBuild = true;

  installPhase = ''
    runHook preInstall
    mkdir -p "$out"
    cp -r node_modules "$out/"
    runHook postInstall
  '';
}
