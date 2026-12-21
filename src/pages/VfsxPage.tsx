export function VfsxPage() {
  return (
    <>
      <section className="sec" id="overview" aria-labelledby="overview-h">
        <h2 id="overview-h">Verifiable archives.</h2>
        <p>
          vfsx packs a directory into a <code>.vfsx.tar.*</code> file that
          carries its own Ed25519 signature, manifest and index. Checking it
          takes one command.
        </p>
        <p>
          <code>.vfsx</code> is part of the name, as in{" "}
          <code>dir.vfsx.tar.zst</code>, so you can always tell it apart from an
          ordinary tarball.
        </p>
      </section>
      <section className="sec" id="approach" aria-labelledby="format-h">
        <h2 id="format-h">One file.</h2>
        <h3>Signed</h3>
        <p>One Ed25519 signature covers every byte.</p>
        <h3>Indexed</h3>
        <p>
          A content-addressed manifest and index allow random access and hash
          checks.
        </p>
        <h3>Compact</h3>
        <p>Identical files are stored once inside the archive.</p>
        <h3>Incremental</h3>
        <p>A delta archive only stores what its base doesn't already have.</p>
      </section>
      <section className="sec" id="examples">
        <h2>Examples</h2>
        <pre>
          {
            "vfsx create ./project -o project.vfsx.tar.zst   # makes your key on first run\nvfsx key export -o mykey.vfsx                   # give this to others\nvfsx verify project.vfsx.tar.zst -k mykey.vfsx  # they check your archive"
          }
        </pre>
        <p className="note">
          zstd is the default. Pass <code>-c xz</code> or <code>-c gzip</code>{" "}
          to use something else.
        </p>
      </section>
      <section className="sec" id="delta" aria-labelledby="delta-h">
        <h2 id="delta-h">Base and delta.</h2>
        <p>
          Files that haven't changed are referenced by hash and never copied
          again.
        </p>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Step</th>
                <th>Command</th>
                <th>What happens</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Create a delta</td>
                <td>
                  <code>vfsx create --base base.vfsx.tar.zst</code>
                </td>
                <td>
                  The new archive points to the base by hash and stores only new
                  or changed files.
                </td>
              </tr>
              <tr>
                <td>Extract</td>
                <td>
                  <code>
                    vfsx extract delta.vfsx.tar.zst --base base.vfsx.tar.zst
                  </code>
                </td>
                <td>
                  The signed manifest records the base's hash, so the wrong base
                  is rejected.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="sec" id="keys" aria-labelledby="keys-h">
        <h2 id="keys-h">Your key.</h2>
        <p>
          The first <code>vfsx create</code> generates an Ed25519 identity in{" "}
          <code>~/.config/vfsx/keys/</code>. Export the public half as a{" "}
          <code>.vfsx</code> file to share it.
        </p>
        <dl className="rows">
          <div>
            <dt>Generate</dt>
            <dd>
              <code>vfsx key gen [--force]</code> creates identity.pub and
              identity.priv
            </dd>
          </div>
          <div>
            <dt>Export</dt>
            <dd>
              <code>vfsx key export -o mykey.vfsx --owner "alice@laptop"</code>{" "}
              writes the public key plus details
            </dd>
          </div>
          <div>
            <dt>Import</dt>
            <dd>
              <code>vfsx key import mykey.vfsx</code> trusts a key so you don't
              need <code>-k</code> later
            </dd>
          </div>
          <div>
            <dt>Verify</dt>
            <dd>
              <code>vfsx verify archive.vfsx.tar.zst -k mykey.vfsx</code> checks
              the signature and every hash
            </dd>
          </div>
        </dl>
      </section>
      <section className="sec" id="cli" aria-labelledby="cli-h">
        <h2 id="cli-h">Eight commands.</h2>
        <pre>
          {
            "vfsx create  [DIR] [-o OUTPUT] [-c ZSTD|XZ|GZIP] [--level N] [--base ARCHIVE] [--follow-links]\nvfsx extract ARCHIVE [-C DIR] [--force] [--base ARCHIVE] [-k KEY]\nvfsx list    ARCHIVE [--json] [--detail]\nvfsx verify  ARCHIVE [-k KEY]\nvfsx key gen [--force]\nvfsx key export [-o FILE] [--owner NAME]\nvfsx key import KEY\nvfsx key show"
          }
        </pre>
        <p className="note">
          By default it archives the current folder with zstd at level 3.
        </p>
      </section>
    </>
  );
}
