{
  description = "The cafeparacosm.org website";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils, ... }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        packagename = "cafeparacosm.org";
        pkgs = nixpkgs.legacyPackages.${system};
        builddeps = with pkgs; [
          nodejs_24
        ];
      in
      {
        packages.default = pkgs.buildNpmPackage {
          name = packagename;
          buildInputs = builddeps;
          src = self;
          npmDeps = pkgs.importNpmLock {
            npmRoot = ./.;
          };
          npmConfigHook = pkgs.importNpmLock.npmConfigHook;
          installPhase = ''
            mkdir $out
            cp -r out/. $out/
          '';
        };
        devShell = pkgs.mkShell {
          name = packagename;
          packages = builddeps ++ [ pkgs.imagemagick pkgs.jq pkgs.netlify-cli ];
        };
      }
    );
}
